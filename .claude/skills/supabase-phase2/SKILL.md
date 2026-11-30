---
name: supabase-phase2
description: Phase 2 planning for moving Liberté Globale data from Netlify Forms to Supabase — Postgres schema (members, inquiries, loan_applications, waitlist, newsletter, donation_pledges, events/rsvps), Row Level Security, Edge Functions for intake and notifications, migrating exported Netlify form data, and a SupabaseSubmitter implementing the FormSubmitter interface. Planning and drafts only; use when writing docs/supabase-plan.md or supabase/ drafts. Never wire Supabase into Phase 1.
---

# Supabase — Phase 2 plan (design only)

## Hard rule
Phase 1 ships with **zero** Supabase: no `@supabase/supabase-js` dependency, no URL/keys, no env vars,
no imports in `src/`. You write `docs/supabase-plan.md` and drafts under `supabase/` (migrations,
functions) that are not referenced by the build. If anyone asks to "just connect it", route to the
orchestrator/architect — it needs an ADR and owner approval.

## Deliverables
1. `docs/supabase-plan.md` — goals, architecture diagram (browser → Edge Function → Postgres), schema,
   RLS, functions, migration plan, cut-over plan, rollback, privacy/retention, cost notes, open questions.
2. `supabase/migrations/*.sql` drafts (check what already exists before adding) — see [schema.md](schema.md).
3. `supabase/functions/submit-form/index.ts` draft — validates, rate-limits, inserts with service role.
4. `src/lib/forms.supabase.draft.ts` is **not** allowed in Phase 1 (it would be type-checked/bundled);
   put the SupabaseSubmitter draft in the plan doc or `supabase/client-draft/` outside `src/`.

## Design principles
- Public site never talks to tables directly. Anonymous browser → `POST /functions/v1/submit-form`
  (Edge Function) → validated insert with the service role. RLS on every table; `anon` gets no table
  privileges at all.
- Staff access through Supabase Auth with a `staff` role claim; RLS policies `using (is_staff())`.
- Members (later): `auth.uid() = user_id` policies on their own rows only.
- Minimise PII; retention policy per table (e.g. inquiries 24 months) — confirm with
  nonprofit-philanthropy-expert / owner. Encrypt nothing client-side; rely on Postgres + least privilege.
- Every table: `id uuid default gen_random_uuid()`, `created_at timestamptz default now()`,
  `source text` ('netlify-import' | 'web'), `consent jsonb` where marketing consent applies.
- Spam: keep honeypot + add per-IP rate limit in the function (hash IP; don't store raw IP).

## SupabaseSubmitter (the seam)
```ts
// Phase 2 only — implements the unchanged FormSubmitter interface from src/lib/forms.ts
export class SupabaseSubmitter implements FormSubmitter {
  constructor(private readonly endpoint: string) {}            // public functions URL, not a secret
  async submit(form: FormName, data: FormPayload): Promise<SubmitResult> {
    // honeypot already handled by readForm(); the Edge Function re-validates everything server-side
    const res = await fetch(this.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form, data }) });
    return res.ok ? { ok: true } : { ok: false, error: `HTTP ${res.status}` };
  }
}
```
Cut-over = change the single `export const submitter = …` line in `src/lib/forms.ts` + add the functions origin to CSP `connect-src` + remove
`data-netlify` (or keep both during a dual-write window). Pages don't change.

## Migration of Netlify form data
Table ↔ form mapping: `service-inquiry`→inquiries, `join-village`→members, `gemach-application`→
loan_applications, `bank-waitlist`→waitlist, `newsletter`→newsletter, `donation-pledge`→donation_pledges,
`event-rsvp`→event_rsvps.
Export each form's submissions (Netlify UI CSV or Forms API with a personal access token held by the
owner, never committed) → map columns to tables (mapping table in the plan) → load via a one-off script
run locally with the service key from env → verify counts → delete exports from disk → owner decides
whether to purge Netlify submissions.

See [schema.md](schema.md) for the table draft and RLS policies.
