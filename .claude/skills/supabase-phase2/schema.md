# Draft schema (Phase 2) — review with architect + security-engineer

```sql
create extension if not exists pgcrypto;

create table public.members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null, email text not null, phone text,
  city text, state text, country text default 'US',           -- avoid full street address unless needed
  interests text[] default '{}', consent jsonb not null default '{}',
  source text not null default 'web', created_at timestamptz not null default now()
);
create table public.inquiries (                               -- contact form
  id uuid primary key default gen_random_uuid(),
  full_name text not null, email text not null, phone text,
  service text, message text check (char_length(message) <= 2000),
  status text not null default 'new' check (status in ('new','in_progress','closed','spam')),
  source text not null default 'web', created_at timestamptz not null default now()
);
create table public.loan_applications (                       -- Gemach interest indication, not underwriting
  id uuid primary key default gen_random_uuid(),
  full_name text not null, email text not null, phone text,
  business_name text, business_stage text, amount_requested_usd integer check (amount_requested_usd > 0),
  purpose text check (char_length(purpose) <= 2000),
  status text not null default 'received' check (status in ('received','reviewing','approved','declined','withdrawn')),
  source text not null default 'web', created_at timestamptz not null default now()
);
create table public.waitlist (                                -- Bank & Payments
  id uuid primary key default gen_random_uuid(),
  email text not null unique, full_name text, kind text check (kind in ('individual','business')),
  business_name text, consent jsonb not null default '{}', source text not null default 'web',
  created_at timestamptz not null default now()
);
create table public.newsletter (
  id uuid primary key default gen_random_uuid(),
  email text not null unique, confirmed_at timestamptz, unsubscribed_at timestamptz,
  source text not null default 'web', created_at timestamptz not null default now()
);
create table public.donation_pledges (                        -- pledges only; payments stay with the processor
  id uuid primary key default gen_random_uuid(),
  full_name text, email text not null, amount_usd integer check (amount_usd > 0),
  recurring boolean default false, anonymous boolean default false,
  receiving_entity text,                                      -- which legal entity receives the gift (TODO(verify))
  source text not null default 'web', created_at timestamptz not null default now()
);
create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title text not null, starts_at timestamptz not null,
  location text, description text, published boolean not null default false
);
create table public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  full_name text not null, email text not null, guests smallint default 0 check (guests between 0 and 10),
  created_at timestamptz not null default now(), unique (event_id, email)
);

-- RLS: on everywhere, anon has no direct access; inserts go through the Edge Function (service role).
alter table public.members enable row level security;           -- repeat for every table
create or replace function public.is_staff() returns boolean language sql stable as
$$ select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'staff', false) $$;
create policy staff_all on public.inquiries for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy member_self on public.members for select to authenticated using (user_id = auth.uid());
create policy events_public_read on public.events for select to anon, authenticated using (published);
revoke all on all tables in schema public from anon;
grant select on public.events to anon;
```
Open questions: which entity owns each dataset (holding co vs nonprofit); retention periods;
double opt-in for newsletter; whether members need auth at launch of Phase 2.
