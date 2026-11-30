# supabase/ — Phase 2 drafts (NOT DEPLOYED)

Nothing here is used by the Phase 1 build. `tsconfig.json` includes only `src` and `tests`, and the client
submitter is a `.txt` file. The full design is in [`docs/supabase-plan.md`](../docs/supabase-plan.md). Don't
wire any of this into `src/` without an ADR and owner approval.

| Path | What it is |
|---|---|
| `migrations/0001_init.sql` | Schema, RLS, grants, `submit_form()` / `newsletter_subscribe()` / `rate_limit_hit()`, and retention. Header says NOT APPLIED. |
| `functions/submit-form/index.ts` | Deno Edge Function. It is the only write path from the website. It handles CORS allow-list, size limits, honeypot, Turnstile, rate limits and per-form validation, then inserts with the secret key. |
| `client-draft/supabaseSubmitter.ts.txt` | `SupabaseSubmitter` (plain `fetch`, no npm dependency) plus a Netlify-fallback wrapper, implementing `FormSubmitter`. |

## Phase 2 how-to (summary; details in the plan §12)

```bash
# 0. Tooling
npm i -g supabase            # or: npx supabase@<pinned version>
supabase login
supabase init                # creates config.toml. Add verify_jwt = false for submit-form (plan §5).
supabase link --project-ref <ref>

# 1. Local first
supabase start
supabase db reset            # applies migrations/ to the local stack
supabase functions serve submit-form --env-file supabase/functions/.env.local   # never commit .env files

# 2. Remote: staging branch/project first, then production
supabase db push
supabase secrets set SUBMIT_FORM_SECRET_KEY_NAME=submit_form ALLOWED_ORIGINS=https://<domain> \
  IP_HASH_SALT=<random> TURNSTILE_SECRET_KEY=<…> RESEND_API_KEY=<…> MAIL_FROM=<…> NOTIFY_TO=<…> SITE_URL=https://<domain>
supabase functions deploy submit-form --no-verify-jwt
```

Then in Netlify, set `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` and `VITE_FORMS_BACKEND=supabase`
(deploy previews first). Copy the client draft to `src/lib/supabaseSubmitter.ts`, apply the one-export change in
`src/lib/forms.ts` (plan §11.2), and add the project origin (plus Turnstile, if used) to the CSP in `netlify.toml`.

**Rollback:** set `VITE_FORMS_BACKEND=netlify` and redeploy.

## Rules
- Use the new keys only. The browser gets the publishable key `sb_publishable_…`; server code and Edge Functions
  get secret keys `sb_secret_…`, sent on the `apikey` header only. Never put a secret key in `VITE_*`, the repo
  or SQL.
- Every table has RLS. anon gets no grants on submission tables. Run the dashboard Security Advisor after every
  migration.
- A form field added or renamed in `src/content/*` or `src/pages/*` needs the matching validator change in
  `functions/submit-form/index.ts` (and a column, if new).
- Never log or email submission contents. Log ids and counts only.
