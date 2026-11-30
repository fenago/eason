-- =============================================================================
-- NOT APPLIED — Phase 2 draft
-- Liberté Globale website: initial schema + Row Level Security.
-- See docs/supabase-plan.md for the reasoning behind every table and policy.
--
-- Security model (summary):
--   * RLS is ENABLED on every table in `public`.
--   * The browser NEVER writes to tables. Public forms POST to the `submit-form`
--     Edge Function, which validates input and calls `public.submit_form(...)`
--     with the project's SECRET key (service_role). anon/authenticated get no
--     insert/update/delete grants on any submission table.
--   * anon may SELECT only published rows of `events` and `news_posts`.
--   * Staff (Supabase Auth users listed in `staff_members`, with MFA / aal2)
--     can read submissions; only `admin` can change roles or delete rows.
--   * Helper functions live in the `private` schema, which is NOT exposed by
--     the Data API.
--
-- PII classes used in comments:  P0 = none / public content,
--   P1 = contact PII (name, email, phone), P2 = sensitive PII (home address,
--   financial need, free-text that may contain personal circumstances).
-- =============================================================================

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
-- RLS policies call private.* helpers as the querying role, so authenticated
-- needs USAGE (not exposed via the Data API, so still not callable over HTTP).
grant usage on schema private to authenticated;

-- -----------------------------------------------------------------------------
-- Types
-- -----------------------------------------------------------------------------
create type public.form_name as enum (
  'join-village',
  'service-inquiry',
  'donation-pledge',
  'gemach-application',
  'bank-waitlist',
  'newsletter',
  'event-rsvp'
);

create type public.submission_status as enum ('new', 'in_review', 'contacted', 'closed', 'spam');
create type public.submission_source as enum ('web', 'netlify_import', 'admin');
create type public.staff_role as enum ('admin', 'staff', 'viewer');
create type public.pledge_frequency as enum ('one_time', 'monthly', 'quarterly', 'annual');
create type public.gemach_loan_type as enum ('personal', 'business');
create type public.gemach_status as enum ('received', 'screening', 'interview', 'approved', 'declined', 'withdrawn');
create type public.newsletter_status as enum ('pending', 'confirmed', 'unsubscribed');
create type public.publish_status as enum ('draft', 'published', 'archived');

-- -----------------------------------------------------------------------------
-- Shared trigger: updated_at
-- -----------------------------------------------------------------------------
create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Staff (internal admin users)
-- -----------------------------------------------------------------------------
create table public.staff_members (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  role        public.staff_role not null default 'viewer',
  display_name text not null check (char_length(display_name) between 1 and 120),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.staff_members is 'P1. Internal staff allowed into the admin area. Invite-only; public sign-ups disabled.';
create trigger staff_members_touch before update on public.staff_members
  for each row execute function private.touch_updated_at();

-- Role helpers. SECURITY DEFINER so they can read staff_members regardless of
-- the caller's RLS; search_path pinned; wrapped in (select ...) in policies so
-- Postgres evaluates them once per statement.
create or replace function private.staff_role()
returns public.staff_role
language sql
stable
security definer
set search_path = ''
as $$
  select sm.role
  from public.staff_members sm
  where sm.user_id = (select auth.uid())
    -- require MFA for anything touching PII
    and coalesce((select auth.jwt()) ->> 'aal', 'aal1') = 'aal2';
$$;

create or replace function private.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.staff_role() is not null;
$$;

create or replace function private.is_editor()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.staff_role() in ('admin', 'staff');
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.staff_role() = 'admin';
$$;

revoke all on function private.staff_role(), private.is_staff(), private.is_editor(), private.is_admin() from public, anon;
grant execute on function private.staff_role(), private.is_staff(), private.is_editor(), private.is_admin() to authenticated;

-- -----------------------------------------------------------------------------
-- Contacts: one row per distinct email address that has submitted anything
-- -----------------------------------------------------------------------------
create table public.contacts (
  id          uuid primary key default gen_random_uuid(),
  email       text not null check (email = lower(email) and char_length(email) between 3 and 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  first_name  text check (char_length(first_name) <= 100),
  last_name   text check (char_length(last_name) <= 100),
  full_name   text check (char_length(full_name) <= 200),   -- forms that ask for one "name" field (donation pledge)
  phone       text check (char_length(phone) <= 40),
  country     text check (char_length(country) <= 80),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint contacts_email_key unique (email)
);
comment on table public.contacts is 'P1. Deduplicated people who contacted LGH via any form.';
create trigger contacts_touch before update on public.contacts
  for each row execute function private.touch_updated_at();

-- -----------------------------------------------------------------------------
-- Submissions envelope: one row per form submission (any form)
-- -----------------------------------------------------------------------------
create table public.form_submissions (
  id                  uuid primary key default gen_random_uuid(),
  form                public.form_name not null,
  contact_id          uuid references public.contacts (id) on delete set null,
  status              public.submission_status not null default 'new',
  source              public.submission_source not null default 'web',
  consent             boolean not null default false,     -- the form's required acknowledgement
  marketing_opt_in    boolean not null default false,     -- optional "send me village updates" box (triggers newsletter double opt-in)
  page_path           text check (char_length(page_path) <= 200),
  ip_hash             text check (char_length(ip_hash) = 64),          -- salted SHA-256, never the raw IP
  legacy_netlify_id   text unique,                                     -- idempotent CSV import
  staff_notes         text check (char_length(staff_notes) <= 4000),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
comment on table public.form_submissions is 'P1. Envelope for every submission; per-form detail tables hang off id.';
create index form_submissions_form_created_idx on public.form_submissions (form, created_at desc);
create index form_submissions_contact_idx on public.form_submissions (contact_id);
create trigger form_submissions_touch before update on public.form_submissions
  for each row execute function private.touch_updated_at();

-- -----------------------------------------------------------------------------
-- Per-form detail tables (1:1 with form_submissions)
-- -----------------------------------------------------------------------------

-- join-village: "Join the Village" membership interest
create table public.join_village_applications (
  submission_id           uuid primary key references public.form_submissions (id) on delete cascade,
  street_address          text check (char_length(street_address) <= 200),  -- TODO(verify): owner may drop this field (data minimisation)
  city                    text check (char_length(city) <= 100),
  region                  text check (char_length(region) <= 100),        -- state / province
  postal_code             text check (char_length(postal_code) <= 20),
  country                 text check (char_length(country) <= 80),
  professional_background text check (char_length(professional_background) <= 4000),
  interests               text check (char_length(interests) <= 500)       -- comma-joined checkbox values
);
comment on table public.join_village_applications is 'P2 (home address + background).';

-- service-inquiry: contact / services inquiry
create table public.service_inquiries (
  submission_id     uuid primary key references public.form_submissions (id) on delete cascade,
  service           text check (char_length(service) <= 120),
  organization      text check (char_length(organization) <= 160),
  message           text not null check (char_length(message) between 1 and 4000)
);
comment on table public.service_inquiries is 'P1/P2 (free text).';

-- donation-pledge: a PLEDGE only. No card / bank data is ever collected here.
create table public.donation_pledges (
  submission_id   uuid primary key references public.form_submissions (id) on delete cascade,
  amount_cents    integer check (amount_cents between 100 and 1000000000),  -- $1 .. $10M; null when "Other (tell us below)"
  amount_label    text not null check (char_length(amount_label) between 1 and 60),  -- option as shown, e.g. '$250'
  currency        char(3) not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  frequency       public.pledge_frequency not null default 'one_time',
  designation     text check (char_length(designation) <= 160),
  is_anonymous    boolean not null default false,
  message         text check (char_length(message) <= 2000)
);
comment on table public.donation_pledges is 'P1 + financial intent. Never store payment instrument data. Tax-deductibility TODO(verify).';

-- gemach-application: interest-free loan application (most sensitive form)
create table public.gemach_applications (
  submission_id          uuid primary key references public.form_submissions (id) on delete cascade,
  loan_type              public.gemach_loan_type not null,                                -- 'Business loan' | 'Personal loan'
  business_stage         text check (char_length(business_stage) <= 80),               -- option label (src/content/gemach.ts)
  amount_range           text not null check (char_length(amount_range) between 1 and 80), -- range label; no exact amounts yet
  repayment_timeline     text check (char_length(repayment_timeline) <= 80),           -- range label
  business_name          text check (char_length(business_name) <= 160),
  need_description       text not null check (char_length(need_description) between 1 and 4000), -- what the money is for
  repayment_plan         text check (char_length(repayment_plan) <= 4000),             -- how they plan to repay
  references_text        text check (char_length(references_text) <= 4000),            -- references & community ties (names third parties: P2)
  heard_about            text check (char_length(heard_about) <= 120),
  city                   text check (char_length(city) <= 100),
  region                 text check (char_length(region) <= 100),
  postal_code            text check (char_length(postal_code) <= 20),
  country                text check (char_length(country) <= 80),
  review_status          public.gemach_status not null default 'received',
  decided_at             timestamptz
);
comment on table public.gemach_applications is 'P2. Financial need. NO SSN/ITIN, bank account numbers, income documents or credit data — those are collected offline after screening.';

-- bank-waitlist: Bank & Payments "coming soon" waitlist
create table public.bank_waitlist (
  submission_id  uuid primary key references public.form_submissions (id) on delete cascade,
  role           text check (role in ('consumer', 'business_owner', 'both')),
  interests      text check (char_length(interests) <= 1000),  -- comma-joined checkbox labels
  business_name  text check (char_length(business_name) <= 160),
  postal_code    text check (char_length(postal_code) <= 20),
  notes          text check (char_length(notes) <= 1000)
);
comment on table public.bank_waitlist is 'P1.';

-- -----------------------------------------------------------------------------
-- Content tables (public read when published)
-- -----------------------------------------------------------------------------
create table public.events (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title        text not null check (char_length(title) between 1 and 160),
  summary      text check (char_length(summary) <= 500),
  starts_at    timestamptz not null,
  ends_at      timestamptz,
  timezone     text not null default 'America/New_York',
  location     text check (char_length(location) <= 200),
  is_virtual   boolean not null default false,
  join_url     text check (join_url ~ '^https://'),
  capacity     integer check (capacity > 0),
  rsvp_open    boolean not null default true,
  status       public.publish_status not null default 'draft',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint events_time_order check (ends_at is null or ends_at > starts_at)
);
comment on table public.events is 'P0. Public when status = published.';
create index events_published_starts_idx on public.events (starts_at) where status = 'published';
create trigger events_touch before update on public.events
  for each row execute function private.touch_updated_at();

-- event-rsvp
create table public.event_rsvps (
  submission_id  uuid primary key references public.form_submissions (id) on delete cascade,
  event_id       uuid references public.events (id) on delete set null,
  event_choice   text not null check (char_length(event_choice) between 1 and 120), -- option label, e.g. 'Village town halls'
  event_slug     text check (char_length(event_slug) <= 80),   -- set when a published events row is targeted
  guests         smallint not null default 0 check (guests between 0 and 10),
  accessibility  text check (char_length(accessibility) <= 500),      -- P2 (may reveal health info)
  questions      text check (char_length(questions) <= 2000)
);
comment on table public.event_rsvps is 'P1/P2.';
create index event_rsvps_event_idx on public.event_rsvps (event_id);

create table public.news_posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title         text not null check (char_length(title) between 1 and 200),
  excerpt       text check (char_length(excerpt) <= 400),
  body_md       text not null check (char_length(body_md) <= 100000),
  cover_image_url text check (cover_image_url ~ '^(/|https://)'),
  author_name   text check (char_length(author_name) <= 120),
  status        public.publish_status not null default 'draft',
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint news_published_has_date check (status <> 'published' or published_at is not null)
);
comment on table public.news_posts is 'P0. Public when status = published and published_at <= now().';
create index news_posts_published_idx on public.news_posts (published_at desc) where status = 'published';
create trigger news_posts_touch before update on public.news_posts
  for each row execute function private.touch_updated_at();

-- -----------------------------------------------------------------------------
-- Newsletter (double opt-in) — separate from form_submissions lifecycle
-- -----------------------------------------------------------------------------
create table public.newsletter_subscribers (
  id                  uuid primary key default gen_random_uuid(),
  email               text not null unique check (email = lower(email) and char_length(email) between 3 and 254),
  status              public.newsletter_status not null default 'pending',
  confirm_token_hash  text check (char_length(confirm_token_hash) = 64),  -- SHA-256 of the emailed token
  token_expires_at    timestamptz,
  unsubscribe_token_hash text check (char_length(unsubscribe_token_hash) = 64),
  consent_text        text not null check (char_length(consent_text) <= 500),
  source              public.submission_source not null default 'web',
  subscribed_at       timestamptz not null default now(),
  confirmed_at        timestamptz,
  unsubscribed_at     timestamptz,
  ip_hash             text check (char_length(ip_hash) = 64),
  updated_at          timestamptz not null default now()
);
comment on table public.newsletter_subscribers is 'P1. Double opt-in; only status=confirmed may be mailed.';
create trigger newsletter_subscribers_touch before update on public.newsletter_subscribers
  for each row execute function private.touch_updated_at();

-- -----------------------------------------------------------------------------
-- Audit log (staff exports / status changes)
-- -----------------------------------------------------------------------------
create table public.audit_log (
  id          bigint generated always as identity primary key,
  actor_id    uuid references auth.users (id) on delete set null,
  action      text not null check (char_length(action) <= 80),
  target      text check (char_length(target) <= 200),
  detail      jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
comment on table public.audit_log is 'P1 (actor ids). Append-only from Edge Functions (secret key).';

-- -----------------------------------------------------------------------------
-- Rate limiting (private, not exposed)
-- -----------------------------------------------------------------------------
create table private.rate_limit_hits (
  bucket      text not null,           -- e.g. 'submit:<ip_hash>' or 'submit-email:<email_hash>'
  hit_at      timestamptz not null default now()
);
create index rate_limit_hits_bucket_time_idx on private.rate_limit_hits (bucket, hit_at desc);

-- Records a hit and returns TRUE if the caller is still within the limit.
create or replace function public.rate_limit_hit(p_bucket text, p_window_seconds integer, p_max integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  hits integer;
begin
  if char_length(p_bucket) > 200 or p_window_seconds not between 1 and 86400 or p_max not between 1 and 10000 then
    raise exception 'invalid rate limit arguments';
  end if;
  -- serialise per bucket to avoid races between concurrent isolates
  perform pg_advisory_xact_lock(hashtextextended(p_bucket, 0));
  select count(*) into hits
  from private.rate_limit_hits
  where bucket = p_bucket and hit_at > now() - make_interval(secs => p_window_seconds);
  if hits >= p_max then
    return false;
  end if;
  insert into private.rate_limit_hits (bucket) values (p_bucket);
  return true;
end;
$$;
revoke all on function public.rate_limit_hit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, integer, integer) to service_role;

-- -----------------------------------------------------------------------------
-- submit_form: atomic insert used ONLY by the submit-form Edge Function.
-- Input has already been validated/normalised in the function; constraints
-- above are the second line of defence.
-- -----------------------------------------------------------------------------
create or replace function public.submit_form(
  p_form     public.form_name,
  p_contact  jsonb,     -- {email, first_name, last_name, full_name, phone, country}
  p_detail   jsonb,     -- per-form fields (see docs/supabase-plan.md §3)
  p_meta     jsonb      -- {consent, marketing_opt_in, page_path, ip_hash, source, legacy_netlify_id, created_at}
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_contact_id    uuid;
  v_submission_id uuid;
  v_event_id      uuid;
  v_email         text := lower(trim(p_contact ->> 'email'));
begin
  if p_form = 'newsletter' then
    raise exception 'newsletter uses newsletter_subscribe()';
  end if;

  -- Upsert contact by email; never blank-out existing values with nulls.
  insert into public.contacts as c (email, first_name, last_name, full_name, phone, country)
  values (
    v_email,
    nullif(p_contact ->> 'first_name', ''),
    nullif(p_contact ->> 'last_name', ''),
    nullif(p_contact ->> 'full_name', ''),
    nullif(p_contact ->> 'phone', ''),
    nullif(p_contact ->> 'country', '')
  )
  on conflict (email) do update set
    first_name = coalesce(excluded.first_name, c.first_name),
    last_name  = coalesce(excluded.last_name,  c.last_name),
    full_name  = coalesce(excluded.full_name,  c.full_name),
    phone      = coalesce(excluded.phone,      c.phone),
    country    = coalesce(excluded.country,    c.country)
  returning id into v_contact_id;

  insert into public.form_submissions (form, contact_id, consent, marketing_opt_in, page_path, ip_hash, source, legacy_netlify_id, created_at)
  values (
    p_form,
    v_contact_id,
    coalesce((p_meta ->> 'consent')::boolean, false),
    coalesce((p_meta ->> 'marketing_opt_in')::boolean, false),
    p_meta ->> 'page_path',
    p_meta ->> 'ip_hash',
    coalesce((p_meta ->> 'source')::public.submission_source, 'web'),
    p_meta ->> 'legacy_netlify_id',
    coalesce((p_meta ->> 'created_at')::timestamptz, now())
  )
  returning id into v_submission_id;

  case p_form
    when 'join-village' then
      insert into public.join_village_applications (submission_id, street_address, city, region, postal_code, country, professional_background, interests)
      values (v_submission_id, p_detail ->> 'street_address', p_detail ->> 'city', p_detail ->> 'region', p_detail ->> 'postal_code',
              p_detail ->> 'country', p_detail ->> 'professional_background', p_detail ->> 'interests');

    when 'service-inquiry' then
      insert into public.service_inquiries (submission_id, service, organization, message)
      values (v_submission_id, p_detail ->> 'service', p_detail ->> 'organization', p_detail ->> 'message');

    when 'donation-pledge' then
      insert into public.donation_pledges (submission_id, amount_cents, amount_label, currency, frequency, designation, is_anonymous, message)
      values (v_submission_id, (p_detail ->> 'amount_cents')::integer, p_detail ->> 'amount_label', coalesce(p_detail ->> 'currency', 'USD'),
              coalesce((p_detail ->> 'frequency')::public.pledge_frequency, 'one_time'),
              p_detail ->> 'designation', coalesce((p_detail ->> 'is_anonymous')::boolean, false), p_detail ->> 'message');

    when 'gemach-application' then
      insert into public.gemach_applications (submission_id, loan_type, business_stage, amount_range, repayment_timeline,
                                              business_name, need_description, repayment_plan, references_text, heard_about,
                                              city, region, postal_code, country)
      values (v_submission_id, (p_detail ->> 'loan_type')::public.gemach_loan_type, p_detail ->> 'business_stage',
              p_detail ->> 'amount_range', p_detail ->> 'repayment_timeline', p_detail ->> 'business_name',
              p_detail ->> 'need_description', p_detail ->> 'repayment_plan', p_detail ->> 'references_text',
              p_detail ->> 'heard_about', p_detail ->> 'city', p_detail ->> 'region',
              p_detail ->> 'postal_code', p_detail ->> 'country');

    when 'bank-waitlist' then
      insert into public.bank_waitlist (submission_id, role, interests, business_name, postal_code, notes)
      values (v_submission_id, p_detail ->> 'role', p_detail ->> 'interests', p_detail ->> 'business_name', p_detail ->> 'postal_code', p_detail ->> 'notes');

    when 'event-rsvp' then
      select e.id into v_event_id from public.events e
      where e.slug = p_detail ->> 'event_slug' and e.status = 'published' and e.rsvp_open;
      insert into public.event_rsvps (submission_id, event_id, event_choice, event_slug, guests, accessibility, questions)
      values (v_submission_id, v_event_id, p_detail ->> 'event_choice', p_detail ->> 'event_slug',
              coalesce((p_detail ->> 'guests')::smallint, 0), p_detail ->> 'accessibility', p_detail ->> 'questions');
  end case;

  return v_submission_id;
end;
$$;
revoke all on function public.submit_form(public.form_name, jsonb, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.submit_form(public.form_name, jsonb, jsonb, jsonb) to service_role;

-- Newsletter: create/refresh a PENDING subscription. Returns true if a
-- confirmation email should be sent (i.e. not already confirmed).
create or replace function public.newsletter_subscribe(
  p_email text, p_confirm_token_hash text, p_unsubscribe_token_hash text,
  p_consent_text text, p_ip_hash text, p_source public.submission_source default 'web'
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_status public.newsletter_status;
begin
  select status into v_status from public.newsletter_subscribers where email = lower(trim(p_email));
  if v_status = 'confirmed' then
    return false;  -- already subscribed; respond identically to avoid enumeration
  end if;
  insert into public.newsletter_subscribers as s
    (email, status, confirm_token_hash, token_expires_at, unsubscribe_token_hash, consent_text, ip_hash, source)
  values (lower(trim(p_email)), 'pending', p_confirm_token_hash, now() + interval '48 hours',
          p_unsubscribe_token_hash, p_consent_text, p_ip_hash, p_source)
  on conflict (email) do update set
    status = 'pending',
    confirm_token_hash = excluded.confirm_token_hash,
    token_expires_at = excluded.token_expires_at,
    unsubscribe_token_hash = excluded.unsubscribe_token_hash,
    consent_text = excluded.consent_text,
    ip_hash = excluded.ip_hash,
    subscribed_at = now(),
    unsubscribed_at = null;
  return true;
end;
$$;
revoke all on function public.newsletter_subscribe(text, text, text, text, text, public.submission_source) from public, anon, authenticated;
grant execute on function public.newsletter_subscribe(text, text, text, text, text, public.submission_source) to service_role;

-- -----------------------------------------------------------------------------
-- Grants. Supabase grants anon/authenticated broad default privileges on new
-- public tables; strip them and grant back only what is needed. RLS still
-- applies on top of every grant below.
-- -----------------------------------------------------------------------------
revoke all on all tables in schema public from anon, authenticated;
revoke all on all tables in schema private from anon, authenticated;

grant select on public.events, public.news_posts to anon, authenticated;
grant insert, update, delete on public.events, public.news_posts to authenticated;

grant select on
  public.contacts, public.form_submissions, public.join_village_applications, public.service_inquiries,
  public.donation_pledges, public.gemach_applications, public.bank_waitlist, public.event_rsvps,
  public.newsletter_subscribers, public.audit_log, public.staff_members
to authenticated;
grant update (status, staff_notes) on public.form_submissions to authenticated;
grant update (review_status, decided_at) on public.gemach_applications to authenticated;
grant update (status, unsubscribed_at) on public.newsletter_subscribers to authenticated;
grant insert, update, delete on public.staff_members to authenticated;
grant delete on public.contacts, public.form_submissions to authenticated;  -- erasure requests (admin only via RLS)

-- -----------------------------------------------------------------------------
-- Row Level Security
-- -----------------------------------------------------------------------------
alter table public.staff_members            enable row level security;
alter table public.contacts                 enable row level security;
alter table public.form_submissions         enable row level security;
alter table public.join_village_applications enable row level security;
alter table public.service_inquiries        enable row level security;
alter table public.donation_pledges         enable row level security;
alter table public.gemach_applications      enable row level security;
alter table public.bank_waitlist            enable row level security;
alter table public.events                   enable row level security;
alter table public.event_rsvps              enable row level security;
alter table public.news_posts               enable row level security;
alter table public.newsletter_subscribers   enable row level security;
alter table public.audit_log                enable row level security;
alter table private.rate_limit_hits         enable row level security;  -- no policies: deny all except service_role

-- Public content -------------------------------------------------------------
-- anon has no access to the private schema, so its policies must not call private.*
create policy "events: anon reads published" on public.events
  for select to anon
  using (status = 'published');
create policy "events: signed-in reads published, staff read all" on public.events
  for select to authenticated
  using (status = 'published' or (select private.is_staff()));
create policy "events: editors insert" on public.events
  for insert to authenticated with check ((select private.is_editor()));
create policy "events: editors update" on public.events
  for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()));
create policy "events: admins delete" on public.events
  for delete to authenticated using ((select private.is_admin()));

create policy "news: anon reads published" on public.news_posts
  for select to anon
  using (status = 'published' and published_at <= now());
create policy "news: signed-in reads published, staff read all" on public.news_posts
  for select to authenticated
  using ((status = 'published' and published_at <= now()) or (select private.is_staff()));
create policy "news: editors insert" on public.news_posts
  for insert to authenticated with check ((select private.is_editor()));
create policy "news: editors update" on public.news_posts
  for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()));
create policy "news: admins delete" on public.news_posts
  for delete to authenticated using ((select private.is_admin()));

-- Staff table ----------------------------------------------------------------
create policy "staff: members read own row, admins read all" on public.staff_members
  for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "staff: admins insert" on public.staff_members
  for insert to authenticated with check ((select private.is_admin()));
create policy "staff: admins update" on public.staff_members
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "staff: admins delete" on public.staff_members
  for delete to authenticated using ((select private.is_admin()));

-- Submissions & PII: staff read; editors triage; admins erase ----------------
-- NOTE: there are deliberately NO insert policies for anon/authenticated.
-- All inserts arrive through the submit-form Edge Function (secret key).
create policy "contacts: staff read" on public.contacts
  for select to authenticated using ((select private.is_staff()));
create policy "contacts: admins delete" on public.contacts
  for delete to authenticated using ((select private.is_admin()));

create policy "submissions: staff read" on public.form_submissions
  for select to authenticated using ((select private.is_staff()));
create policy "submissions: editors triage" on public.form_submissions
  for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()));
create policy "submissions: admins delete" on public.form_submissions
  for delete to authenticated using ((select private.is_admin()));

create policy "join: staff read" on public.join_village_applications
  for select to authenticated using ((select private.is_staff()));
create policy "service: staff read" on public.service_inquiries
  for select to authenticated using ((select private.is_staff()));
create policy "pledges: staff read" on public.donation_pledges
  for select to authenticated using ((select private.is_staff()));
create policy "bank: staff read" on public.bank_waitlist
  for select to authenticated using ((select private.is_staff()));
create policy "rsvps: staff read" on public.event_rsvps
  for select to authenticated using ((select private.is_staff()));

-- Gemach is P2: viewers cannot read it, only staff/admin.
create policy "gemach: editors read" on public.gemach_applications
  for select to authenticated using ((select private.is_editor()));
create policy "gemach: editors update review" on public.gemach_applications
  for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()));

create policy "newsletter: staff read" on public.newsletter_subscribers
  for select to authenticated using ((select private.is_staff()));
create policy "newsletter: editors update" on public.newsletter_subscribers
  for update to authenticated using ((select private.is_editor())) with check ((select private.is_editor()));

create policy "audit: admins read" on public.audit_log
  for select to authenticated using ((select private.is_admin()));

-- -----------------------------------------------------------------------------
-- Retention (see docs/supabase-plan.md §8). Periods are TODO(verify) with counsel.
-- -----------------------------------------------------------------------------
create or replace function private.apply_retention()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from private.rate_limit_hits where hit_at < now() - interval '2 days';

  -- unconfirmed newsletter sign-ups
  delete from public.newsletter_subscribers
  where status = 'pending' and subscribed_at < now() - interval '30 days';

  -- spam-marked submissions
  delete from public.form_submissions
  where status = 'spam' and created_at < now() - interval '30 days';

  -- closed, non-gemach submissions after 24 months
  delete from public.form_submissions
  where status = 'closed' and form <> 'gemach-application'
    and updated_at < now() - interval '24 months';

  -- declined/withdrawn gemach applications after 24 months
  delete from public.form_submissions fs
  using public.gemach_applications g
  where g.submission_id = fs.id
    and g.review_status in ('declined', 'withdrawn')
    and coalesce(g.decided_at, fs.updated_at) < now() - interval '24 months';

  -- contacts with no remaining submissions
  delete from public.contacts c
  where not exists (select 1 from public.form_submissions fs where fs.contact_id = c.id)
    and c.updated_at < now() - interval '30 days';
end;
$$;
revoke all on function private.apply_retention() from public, anon, authenticated;

-- Enable pg_cron in the dashboard (Database > Extensions) first, then:
-- select cron.schedule('lgh-retention', '17 3 * * *', $$select private.apply_retention()$$);

