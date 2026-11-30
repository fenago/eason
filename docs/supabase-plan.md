# Supabase — Phase 2 plan (design only)

> **Status: NOT IMPLEMENTED.** Phase 1 ships on Netlify only. Nothing in `src/`, `package.json`, `netlify.toml`
> or the Netlify environment refers to Supabase. Everything below is a plan plus drafts under `supabase/`
> that the build does not read. Wiring it in needs an ADR and owner approval (see `docs/ARCHITECTURE.md`).
>
> Checked against the Supabase docs on 2026-11-30 (API keys, Edge Functions secrets/CORS/auth, RBAC,
> Turnstile, rate limiting, pricing). Items marked **TODO(verify)** need an owner, counsel or vendor answer.

## Contents
1. Goals and non-goals
2. Architecture
3. Data model and field contract
4. Row Level Security: the decision
5. Edge Functions
6. Spam and abuse controls
7. Staff authentication and roles
8. Storage
9. Data retention and privacy
10. Migrating Netlify Forms submissions
11. Configuration: env vars, the code switch, CSP
12. Rollout and rollback
13. Cost notes
14. Open questions
15. How the drafts were checked

---

## 1. Goals and non-goals

**Goals**
- Swapping the form backend is a drop-in. Pages and `NetlifyForm` stay the same. The switch is one export in
  `src/lib/forms.ts` (§11.2), controlled by a build-time flag, so rollback is a redeploy.
- Every submission lands in Postgres with typed columns and constraints, not a blob, so staff can triage it.
- Least privilege: the browser never touches tables. RLS is on everywhere. PII is readable only by MFA-verified staff.
- Spam resistance at least as good as Netlify's: honeypot, captcha, rate limits and size limits.
- Newsletter uses **double opt-in**.
- Netlify history is imported with no duplicates and the import can be re-run.

**Non-goals (Phase 2)**
- Taking payments. Donation pledges stay pledges, and card or bank data is never stored.
- Member accounts and a member portal. The schema leaves room for them (§3.6).
- File uploads (§8).
- Serving events/news from Supabase at launch. The tables exist so a later CMS step needs no schema change. The
  prerendered pages keep reading `src/content/*.ts` until that step is approved.

## 2. Architecture

```
Browser (prerendered page on Netlify)
   │  POST JSON {form, data, page}
   │  headers: Content-Type, apikey: sb_publishable_…  (no Authorization)
   ▼
Edge Function  submit-form  (Deno, verify_jwt = false)
   │  origin allow-list (CORS) → 16 KB cap → shape check → honeypot → Turnstile
   │  → rate limits (Postgres) → per-form validation/normalisation
   │  → rpc submit_form()/newsletter_subscribe() with the SECRET key
   │  → after the response: staff alert email / opt-in email (Resend)
   ▼
Postgres (RLS on every table; anon has no grants on submission tables)
   ▲
   │  supabase-js with a user JWT (aal2) → RLS policies → staff read/triage
Admin (Supabase Auth, invite-only, MFA) · admin-export Edge Function (CSV)
```

**Keys.** Use the new key model only. The **publishable** key (`sb_publishable_…`) goes in the browser and
replaces `anon`. A **secret** key (`sb_secret_…`) is used in Edge Functions and scripts and replaces
`service_role`. The legacy `anon`/`service_role` JWT keys work only "until the end of 2026" per the docs, so a
project created for Phase 2 must not depend on them. Secret keys go on the `apikey` header only, never as
`Authorization: Bearer` (they are not JWTs). Because the platform's `verify_jwt` check only understands legacy
JWT keys, `submit-form` is deployed with `verify_jwt = false` and does its own gatekeeping. Create a named secret
key `submit_form` so it can be rotated independently. The function reads it with
`SUBMIT_FORM_SECRET_KEY_NAME=submit_form` from the `SUPABASE_SECRET_KEYS` JSON dictionary.

The browser needs **no npm dependency**. `SupabaseSubmitter` is a plain `fetch` to the function URL.

## 3. Data model and field contract

Full DDL: `supabase/migrations/0001_init.sql`. Conventions: `uuid` PKs (`gen_random_uuid()`), `timestamptz`,
`updated_at` triggers, a `CHECK` length bound on every text column, enums for closed sets, and money in integer
cents.

PII classes: **P0** public content · **P1** contact PII (name, email, phone) · **P2** sensitive (home address,
financial need, free text about personal circumstances, accessibility/health hints, third-party references).

### 3.1 Shape: envelope plus per-form detail

| Table | Purpose | PII |
|---|---|---|
| `contacts` | One row per email (lower-cased, unique). Name parts, `full_name`, phone, country. Upsert never blanks existing values. | P1 |
| `form_submissions` | One row per submission: `form` enum, `contact_id`, `status` (new/in_review/contacted/closed/spam), `source` (web/netlify_import/admin), `consent`, `marketing_opt_in`, `page_path`, `ip_hash` (salted SHA-256, never the raw IP), `legacy_netlify_id` (unique, for idempotent import), `staff_notes` | P1 |
| `join_village_applications` | street address (TODO(verify): owner may drop it), city, state→`region`, postal code, country, professional background, interests | **P2** |
| `service_inquiries` | service, organization, message | P1/P2 |
| `donation_pledges` | `amount_label` (as shown, e.g. "$250" or "Other (tell us below)"), `amount_cents` (null for Other), currency, `frequency` enum, designation, anonymous flag, message. **No payment data.** | P1 |
| `gemach_applications` | loan type enum, business stage, amount **range**, repayment timeline, business name, need description, repayment plan, references, heard-about, city/state/postal/country, `review_status` workflow | **P2** |
| `bank_waitlist` | role (consumer/business_owner/both), interests, business name, ZIP, notes | P1 |
| `event_rsvps` | event choice label, `event_slug` (derived), optional `event_id` → `events`, guests, accessibility, questions | P1/P2 |
| `newsletter_subscribers` | email, `status` (pending/confirmed/unsubscribed), hashed confirm and unsubscribe tokens, consent text, timestamps | P1 |
| `events`, `news_posts` | content tables. Public read when published. | P0 |
| `staff_members` | `user_id` → `auth.users`, `role` (admin/staff/viewer) | P1 |
| `audit_log` | staff exports and status changes | P1 |
| `private.rate_limit_hits` | rate-limit counter in an unexposed schema | hashes only |

Why an envelope: triage (status, notes, consent, source, retention) works the same for every form, and
`contacts` dedupes people across forms. The skill's draft names map like this: `members` → `contacts` plus
`join_village_applications`; `inquiries` → `service_inquiries`; `loan_applications` → `gemach_applications`;
`waitlist` → `bank_waitlist`; `newsletter` → `newsletter_subscribers`.

### 3.2 Field contract (HTML `name` → column)

The function **normalises keys**: it lower-cases them and strips non-alphanumerics, so `first_name`,
`firstName` and `first-name` are the same field. Unknown fields are dropped. Values are the visible option labels
from `src/content/*.ts`. Enumerations are mapped (e.g. "Business loan" → `business`, "One time" → `one_time`,
"A business owner" → `business_owner`). Label-only selects (stage, ranges, event) are stored as bounded text.

| Form | Fields the pages send today | Required server-side |
|---|---|---|
| `join-village` | first_name, last_name, email, phone, country, address, city, state, postal_code, background, consent | first/last name, email, country, consent (also counts as the email-updates opt-in → double opt-in) |
| `service-inquiry` | first_name, last_name, email, phone, service, message | first/last name, email, message |
| `donation-pledge` | name, email, amount, frequency, message, consent | name, email, amount, frequency, consent |
| `gemach-application` | firstName, lastName, email, phone, city, state, loanType, amountRange, businessName, businessStage, purpose, repaymentTimeline, repaymentPlan, references, heardAbout, consent, updates | names, email, city, state, loanType, amountRange, businessStage, purpose, repaymentTimeline, repaymentPlan, consent |
| `bank-waitlist` | name, email, zip, role, businessName, interests (multi), consent | name, email, zip, consent |
| `event-rsvp` | name, email, event, questions, updates | name, email, event |
| `newsletter` | email | email |

Infrastructure fields: `bot-field` (honeypot: if filled, the function returns a fake 200 and stores nothing) and
`cf-turnstile-response` (added automatically by the Turnstile widget). An `updates` checkbox triggers newsletter
double opt-in. **Rule for builders:** a new or renamed field needs a matching change in
`supabase/functions/submit-form/index.ts` (validators), and in the migration if it needs a new column. The
Phase 2 QA gate should include a contract test that posts each prerendered form's field list to a local function.

### 3.3 Constraints as a second line of defence
Constraints in the database repeat the function's checks: email format and lower case, text lengths, amount
ranges, enum values, slug formats, `events.ends_at > starts_at`, and published news must have `published_at`. A
CHECK violation comes back to the browser as a 400, not a 500.

### 3.4 Insert path is a single transaction
`public.submit_form(form, contact jsonb, detail jsonb, meta jsonb)` upserts the contact, inserts the envelope and
inserts the detail row in one function call, so the insert is atomic. `EXECUTE` is granted to `service_role`
only. `public.newsletter_subscribe(...)` returns the same result whether the email is new, pending or already
confirmed, so it cannot be used to check whether an address is subscribed.

### 3.5 Content tables
`events` (slug, title, summary, starts/ends, timezone, location, virtual flag, `join_url` https-only, capacity,
`rsvp_open`, `status`) and `news_posts` (slug, title, excerpt, `body_md`, cover URL, author, status,
`published_at`). RSVPs link to an event row when the derived slug (e.g. "Village town halls" →
`village-town-halls`, which matches the ids in `src/content/events.ts`) is a published event. Otherwise
only the label is kept.

### 3.6 Later: member accounts
If members get logins, add `contacts.user_id uuid unique references auth.users` and a policy
`using (user_id = (select auth.uid()))` for own-row reads. No other change is needed.

## 4. Row Level Security: the decision

**Options considered**
- **A. Direct anon inserts from the browser** with the publishable key and strict `WITH CHECK` policies on each
  table. There are fewer moving parts, but captcha, rate limits, cross-table atomicity, field normalisation and
  email alerts can't be enforced in a policy. Every insertable table is then reachable by any script that holds
  the (public) publishable key, and RLS policies on `INSERT … RETURNING` can leak data if a `SELECT` policy is
  ever loosened.
- **B. Edge Function only (recommended).** anon gets **no** privileges on submission tables, so even a
  misconfigured policy cannot expose or accept rows. All writes go through `submit-form`. It validates, applies
  captcha and rate limits, and inserts with the secret key through one `security invoker` function that only
  `service_role` may execute.

**Recommendation: B.** The forms collect P2 data (Gemach financial need, home addresses), the site's audience
deserves strong privacy, and B is the only option that supports captcha, rate limits and double opt-in. The cost
is one function, which the drafts already include.

**Policies in the migration**
- RLS is enabled on every table, including `private.rate_limit_hits` (which has no policies).
- The default Supabase grants are revoked from `anon`/`authenticated`. Only what is needed is granted back:
  `select` on events/news; column-level `update` for triage (`status`, `staff_notes`, `review_status`, …).
- `anon`: `select` on `events`/`news_posts` where published. Nothing else. anon policies never call
  `private.*` helpers, and anon has no usage on that schema.
- `authenticated`: access depends on `private.staff_role()`. It is a `security definer`, `stable` function with
  `search_path = ''` that reads `staff_members` for `(select auth.uid())` **and requires `aal = 'aal2'` (MFA)**.
  Policies wrap the helpers as `(select private.is_staff())` so Postgres evaluates them once per statement.
  - `viewer`: reads everything except Gemach.
  - `staff`: viewer access plus Gemach read, triage updates and content editing.
  - `admin`: staff access plus deletes (erasure requests), staff management and the audit log.
- `service_role` (Edge Functions and scripts) bypasses RLS. Only server code holds a secret key.

Why a table and not a JWT custom claim: a `staff_members` lookup takes effect immediately (no token refresh), and
the MFA check is in the same place. If query volume ever matters, add the documented Custom Access Token Hook to
put `user_role` in the JWT and change `private.staff_role()` to read `auth.jwt() ->> 'user_role'`.

## 5. Edge Functions

All functions run on Deno. Shared code goes in `supabase/functions/_shared/` (validators, CORS, email) once a
second function needs it.

```toml
# supabase/config.toml (Phase 2)
[functions.submit-form]
verify_jwt = false        # sb_ keys are not JWTs; the function authorises itself
[functions.newsletter-confirm]
verify_jwt = false        # opened from an email link
[functions.admin-export]
verify_jwt = false        # authorised in code via @supabase/server withSupabase({ auth: 'user' })
```

### 5.1 `submit-form` (drafted: `supabase/functions/submit-form/index.ts`)
Order of checks:
1. Method and `Content-Type: application/json`.
2. **CORS restricted to the site**: `ALLOWED_ORIGINS` (exact) plus optional `ALLOWED_ORIGIN_PATTERN` for Netlify deploy
   previews. Other origins get 403 with no CORS headers.
3. Body capped at **16 KB**, read with a hard cap even if `Content-Length` is missing. At most 40 fields, keys
   of 64 characters or fewer, string values only. Values are NFC-normalised with control characters stripped.
4. Honeypot `bot-field`: returns a fake 200.
5. Turnstile token verified with `siteverify`, failing closed. The token's hostname must be one of ours.
   Turnstile is skipped when `TURNSTILE_SECRET_KEY` is unset.
6. Rate limits through `rate_limit_hit()`: 5 per 10 minutes per IP per form, 30 per day per IP, and 3 per hour per
   email per form. The limiter fails **open** if the database call errors, because captcha and the honeypot
   still apply. Change this to fail closed if abuse appears.
7. Per-form validation (§3.2) returns `400 {ok:false, error, fields}`. Field keys are normalised and
   `SupabaseSubmitter` maps them back to the form's own field names.
8. `rpc('submit_form')` runs with the secret key. CHECK or cast violations become 400; anything else becomes a
   500 with a generic message.
9. After the response (`EdgeRuntime.waitUntil`): a staff alert email to `NOTIFY_TO` with **no PII** (form type
   and reference id only), plus newsletter double opt-in if `updates` was ticked.
10. Logs record only form, status and id. Never payloads.

### 5.2 Newsletter double opt-in
`submit-form` (form `newsletter`, or `updates=yes` on another form) calls `newsletter_subscribe()` with
SHA-256 hashes of two random 256-bit tokens and emails the confirm link. The response is always 200.
`newsletter-confirm` (to write in Phase 2):

```ts
// GET /functions/v1/newsletter-confirm?token=…   (verify_jwt = false)
// 1. hash = sha256(token); 2. update newsletter_subscribers
//      set status='confirmed', confirmed_at=now(), confirm_token_hash=null
//    where confirm_token_hash = hash and status='pending' and token_expires_at > now()
//    returning id;
// 3. 303 redirect to `${SITE_URL}/?newsletter=confirmed` (or `=expired`), no PII in the URL.
```
Unsubscribe works the same way with `unsubscribe_token_hash` (a one-click link in every mailing, plus a
`List-Unsubscribe` header). Only `status = 'confirmed'` rows are ever exported for mailing.

### 5.3 `admin-export` (to write in Phase 2)
`withSupabase({ auth: 'user' })` from `@supabase/server` runs queries as the signed-in staff user, so **RLS
decides what they can export**. Steps: check `aal2`, read `form` and date range from the query, select through
`ctx.supabase` (not the admin client), stream CSV (escape cells beginning with `= + - @` to block CSV formula
injection), and write an `audit_log` row (actor, form, range, row count) with `ctx.supabaseAdmin`.

### 5.4 Email provider
The drafts use **Resend** over plain `fetch` (`RESEND_API_KEY`). Any provider with an HTTP API works.
Sender domain: TODO(verify). It needs SPF/DKIM/DMARC on the org's domain.

## 6. Spam and abuse controls

| Layer | Phase 1 (Netlify) | Phase 2 (Supabase) |
|---|---|---|
| Honeypot | `bot-field` (client drops bot submissions) | kept on the client, plus a server check |
| Captcha | Netlify spam filter | **Cloudflare Turnstile** (free; the docs' Edge Function example). Recommend enabling at launch for gemach/join/bank, and for all forms if spam appears. hCaptcha is the alternative. |
| Rate limit | none | Postgres sliding window per hashed IP and per hashed email. No extra vendor. Upstash Redis (the docs' example) is an option only if volume ever needs it. |
| Size and shape | browser `maxLength` | 16 KB body, 40 fields, per-field length, DB CHECKs |
| Origin | same-origin POST | CORS allow-list. Note that a missing or forged `Origin` from non-browser clients is stopped by captcha and rate limits, not CORS. |

Turnstile requires CSP changes (§11.3) and a React widget. Use `@marsidev/react-turnstile` or the plain script
(Phase 2 dependency decision). The widget adds the `cf-turnstile-response` hidden input inside the form, so
`readForm()` sends it with no other changes.

## 7. Staff authentication and roles

- Supabase Auth with email OTP / magic link. **Public sign-ups disabled**. Staff are invited from the dashboard,
  then given a row in `staff_members` by an admin.
- **MFA (TOTP) is required.** RLS requires `aal2`, so a stolen magic link alone shows nothing.
- Roles: `admin` (the owner and at most one deputy), `staff` (program team; Gemach access), `viewer` (read
  non-Gemach submissions).
- Enable Auth CAPTCHA (Turnstile) on the sign-in form and set short JWT expiry (≤ 1 h). Use the asymmetric JWT
  signing keys.
- Admin UI. **Phase 2a:** a minimal `/admin` route set built as a separate client-only bundle, not
  prerendered and `noindex`, for listing, triage and export. **Until then:** the owner uses the Supabase
  dashboard. Dashboard access gives full DB access, so limit it to the owner and do not give the dashboard to
  general staff.

## 8. Storage
None in Phase 2. No form asks for files, and the Gemach copy tells applicants not to send sensitive documents.
If document collection is ever needed, it should happen after screening, through a private bucket with per-object
RLS and signed URLs that expire within minutes, and needs a separate privacy review.

## 9. Data retention and privacy

Implemented as `private.apply_retention()`, scheduled daily with `pg_cron`. **All periods are TODO(verify) with
counsel and the owner.**

| Data | Proposed retention |
|---|---|
| `private.rate_limit_hits` | 2 days |
| Pending (unconfirmed) newsletter sign-ups | 30 days |
| Submissions marked `spam` | 30 days |
| Closed non-Gemach submissions | 24 months after closing |
| Declined/withdrawn Gemach applications | 24 months after decision |
| Approved Gemach applications | for the life of the loan plus the period counsel advises (not auto-deleted) |
| Contacts with no remaining submissions | 30 days after the last one is deleted |
| Confirmed newsletter subscribers | until unsubscribe. Unsubscribed rows are kept as a suppression record. |

Other measures:
- No raw IPs. Salted hashes use the `IP_HASH_SALT` secret.
- Staff alert emails contain no PII.
- Erasure requests: an admin deletes the `contacts` row and its `form_submissions` (details cascade).
- The privacy policy (`src/content/privacy.ts`) must name Supabase (database, region), Resend (email) and
  Cloudflare (Turnstile) as processors before cut-over.
- Choose the project **region** for the audience (e.g. `us-east-1`).
- Daily backups (Pro plan) keep deleted rows for up to 7 days. Mention this in the policy.

## 10. Migrating Netlify Forms submissions

1. **Export.** The owner exports each Netlify form to CSV (Netlify UI → Forms → form → Download CSV). As an
   alternative, the Netlify API `GET /api/v1/forms/{form_id}/submissions` returns JSON with `id` and
   `created_at`. Use a personal access token held by the owner and **never committed**. Keep the files outside
   the repo (`.gitignore` already blocks `.env*`, but CSVs must also never be added).
2. **Map.** CSV columns are the form field names (§3.2) plus Netlify metadata. The exact metadata headers are
   TODO(verify) against a real export. Use the Netlify submission id as `legacy_netlify_id`. If the CSV has no
   id, use `sha256(form + created_at + email)`.
3. **Import** with a one-off local Deno script that reuses the same validators (Phase 2 refactor: move
   `validators` into `supabase/functions/_shared/validate.ts`):

```ts
// scripts/import-netlify.ts — run locally: deno run -A import-netlify.ts join-village ./export.csv
// env: SUPABASE_URL, SUPABASE_SECRET_KEY (a dedicated `import` secret key, revoked afterwards)
import { parse } from 'jsr:@std/csv';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { validateForm } from '../supabase/functions/_shared/validate.ts';

const [form, path] = Deno.args;
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SECRET_KEY')!, { auth: { persistSession: false } });
const rows = parse(await Deno.readTextFile(path), { skipFirstRow: true }) as Record<string, string>[];
let ok = 0, dup = 0, bad = 0;
for (const row of rows) {
  const r = validateForm(form, row);                       // same rules as the live function
  if (!r.ok) { bad++; console.error('invalid row', row['id'] ?? '?', Object.keys(r.errors)); continue; }
  const { error } = await db.rpc('submit_form', {
    p_form: form, p_contact: r.value.contact, p_detail: r.value.detail,
    p_meta: { consent: r.value.consent, source: 'netlify_import',
              legacy_netlify_id: row['id'] ?? await hashRow(form, row), created_at: row['created_at'] ?? row['Created at'] },
  });
  if (error?.code === '23505') dup++; else if (error) { bad++; console.error(error.code); } else ok++;
}
console.log({ form, total: rows.length, ok, dup, bad });   // counts only, never PII
```
   Newsletter rows import into `newsletter_subscribers` with `status = 'confirmed'` **only if** the Netlify form
   had explicit consent wording. Otherwise import them as `pending` and send one re-permission email.
4. **Verify.** Row counts per form match Netlify's counts (minus spam), and spot-check 5 rows per form.
5. **Clean up.** Securely delete the CSVs and revoke the `import` secret key. The owner decides whether and when to
   delete submissions in Netlify (recommendation: 30 days after cut-over).

The import is idempotent (`legacy_netlify_id` is unique), so a final top-up import of anything that arrived in
Netlify during the fallback window (§12) is safe.

## 11. Configuration

### 11.1 Environment variables

**Netlify (build time; `VITE_*` values are public and bundled):**

| Var | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://<project-ref>.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_…` (never a secret key) |
| `VITE_FORMS_BACKEND` | `netlify` (default) or `supabase`. This is the rollout switch. |
| `VITE_TURNSTILE_SITE_KEY` | Turnstile site key (if captcha is enabled) |

**Edge Function secrets** (`supabase secrets set …`; `SUPABASE_URL`, `SUPABASE_SECRET_KEYS`,
`SUPABASE_PUBLISHABLE_KEYS` are provided automatically):

| Secret | Purpose |
|---|---|
| `SUBMIT_FORM_SECRET_KEY_NAME` | `submit_form` (name of the dedicated secret key; default `default`) |
| `ALLOWED_ORIGINS` | `https://<prod-domain>,https://www.<prod-domain>` TODO(verify) domain |
| `ALLOWED_ORIGIN_PATTERN` | optional, e.g. `^https://deploy-preview-\d+--<site>\.netlify\.app$` |
| `IP_HASH_SALT` | 32+ random bytes |
| `TURNSTILE_SECRET_KEY` | enables captcha |
| `RESEND_API_KEY`, `MAIL_FROM`, `NOTIFY_TO`, `SITE_URL` | email |

### 11.2 The exact code change in `src/lib/forms.ts`
Copy `supabase/client-draft/supabaseSubmitter.ts.txt` to `src/lib/supabaseSubmitter.ts`, then:

```diff
+import { supabaseWithNetlifyFallback } from './supabaseSubmitter';
+
 /**
  * Form submission seam.
@@
-/** The active submitter. Change this single line in Phase 2. */
-export const submitter: FormSubmitter = netlifySubmitter;
+/** The active submitter. Phase 2: chosen at build time by VITE_FORMS_BACKEND (default: Netlify). */
+export const submitter: FormSubmitter =
+  import.meta.env.VITE_FORMS_BACKEND === 'supabase' ? supabaseWithNetlifyFallback : netlifySubmitter;
```

`supabaseWithNetlifyFallback` posts to the function. On a network error, timeout or 5xx it re-submits through
Netlify Forms so nothing is lost. Validation (4xx) and 429 responses are **not** retried. After the soak period,
change the export to `supabaseSubmitter` (no fallback) and remove `data-netlify` from `NetlifyForm`.
Optional UI step: show `res.fields` messages next to inputs. `NetlifyForm` ignores them today, and native
`required`/`maxLength` already cover most cases.

The two files import each other: `supabaseSubmitter.ts` imports `netlifySubmitter` from `forms.ts` and only uses
it inside a function body, so this is safe in ESM. The draft was type-checked against the current `forms.ts`
with the repo's strict tsconfig, and a Vitest check covered the fallback and 4xx paths.

### 11.3 CSP (`netlify.toml`)
- `connect-src 'self' https://<project-ref>.supabase.co`
- With Turnstile: `script-src 'self' https://challenges.cloudflare.com` and
  `frame-src https://challenges.cloudflare.com`
- `form-action 'self'` stays as it is (the fetch fallback still POSTs to `/`).

## 12. Rollout and rollback

1. **Provision.** Create the project on the Pro plan in the chosen region. Create publishable and secret keys
   (`default` and `submit_form`). Disable legacy keys. Disable sign-ups and enable MFA.
2. **Apply.** Run `supabase db push` for `0001_init.sql` on a **branch/staging project first**. Run the
   Security and Performance Advisors and fix every finding. Enable `pg_cron` and schedule retention.
3. **Deploy functions.** Set secrets and deploy `submit-form` and `newsletter-confirm`. Run the contract test
   (§3.2) from a deploy preview (`ALLOWED_ORIGIN_PATTERN`).
4. **Staff.** Invite the owner, enroll MFA and insert the `staff_members` admin row.
5. **Deploy preview.** Set `VITE_FORMS_BACKEND=supabase` on the deploy-preview context only. Submit every form,
   check rows, emails, double opt-in, a rate-limit hit and a honeypot hit.
6. **Production with fallback.** Set `VITE_FORMS_BACKEND=supabase` in production and redeploy. Netlify Forms stays
   registered (the forms keep `data-netlify`) as the fallback. Watch function logs and Netlify Forms for
   fallback arrivals.
7. **Import history** (§10). After 2 weeks with no fallback arrivals, do a final top-up import.
8. **Finish.** Switch the export to `supabaseSubmitter`, remove `data-netlify`/`netlify-honeypot` from
   `NetlifyForm` and update QA (Phase 1 QA asserts Netlify forms exist in the HTML). Delete Netlify submissions
   per §10.5.

**Rollback** (at any point up to step 8): set `VITE_FORMS_BACKEND=netlify` and redeploy, or re-publish the
previous Netlify deploy, which is instant. Submissions already in Supabase stay there and can be exported with
`admin-export`. Database rollback: the migration only adds objects, so a bad state is fixed with a forward
migration or by restoring a backup. Never use `db reset` on production. After step 8, rollback means reverting
that commit, which restores `data-netlify`.

## 13. Cost notes (supabase.com/pricing, checked 2026-11-30)

| Item | Free | Recommended |
|---|---|---|
| Supabase | $0. 500 MB DB, 500k function invocations/mo. **Pauses after 1 week of inactivity. No backups.** | **Pro, from $25/mo**: 8 GB disk, 2M invocations, never paused, daily backups kept 7 days, $10 compute credit |
| Turnstile | free | free |
| Resend (or similar) | free tier (TODO(verify) current limits) | paid tier only if newsletter volume grows |

Expected volume (hundreds of submissions a month) is far below the limits. Pro is recommended for production
because a paused project would drop real applications and backups matter for P2 data. Use the Free tier for a
staging project. Optional add-on: Point-in-Time Recovery is not needed at this scale.

## 14. Open questions (owner / counsel)
1. Which legal entity controls each dataset (holding company vs. a nonprofit/Gemach entity)? This affects the
   privacy policy and who may see Gemach data.
2. Retention periods (§9), especially for Gemach applications.
3. Should the Join form keep collecting street address (marked TODO(verify) in `src/content/join.ts`)?
4. Production domain and sender domain for `ALLOWED_ORIGINS`, `MAIL_FROM` and SPF/DKIM.
5. Turnstile at launch: all forms or only P2 forms?
6. Did the Netlify-era newsletter wording count as explicit consent (decides confirmed vs. re-permission on import)?
7. Who are the first staff users, and with what roles?

## 15. How the drafts were checked
- `0001_init.sql` was applied cleanly to a throwaway local PostgreSQL 16 with stubbed Supabase roles and `auth`
  schema. Tests confirmed:
  - anon reads only published events and is denied on contacts, submissions, `submit_form` and `rate_limit_hit`;
  - non-staff and staff without MFA (`aal1`) see 0 PII rows, while staff with `aal2` see all;
  - viewers cannot read Gemach;
  - staff can update `status` but not `form`, and cannot delete;
  - every form inserts atomically, and CHECK violations roll back;
  - the rate limiter allows N and then blocks;
  - the contact upsert merges without blanking existing values;
  - retention runs.
  It was **not** run against a real Supabase project. Run the Advisors in step 12.2.
- `submit-form/index.ts` was type-checked with `tsc --strict` using Deno shims. It was smoke-tested in Node with a
  stubbed client using the real page payloads: CORS allow/deny, 415, 413, honeypot, validation errors, label
  mapping for every form, rate-limit 429, and newsletter opt-in. Run `deno check` and
  `supabase functions serve` in Phase 2.
- `supabaseSubmitter.ts.txt` was type-checked against the current `src/lib/forms.ts` with the swap applied, and
  passed a Vitest check of the fallback and 4xx behaviour (in a scratch copy; nothing in `src/` changed).
