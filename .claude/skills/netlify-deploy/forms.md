# Netlify Forms — details & gotchas

Forms = the `FormName` union in `src/lib/forms.ts` (read it; it is the registry):
`service-inquiry` (/contact), `join-village` (/join), `gemach-application` (/gemach), `bank-waitlist` (/bank),
`newsletter` (footer — therefore on every page; one definition is enough for detection),
`donation-pledge` (/donate — pledge/interest only; payment is a processor link-out), `event-rsvp` (/events).

Markup requirements (in the prerendered HTML)
```html
<form name="service-inquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="service-inquiry">
  <p class="visually-hidden" aria-hidden="true"><label>Don’t fill this out: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  … real fields with name attributes …
</form>
```
- Netlify strips `data-netlify` and injects its own hidden `form-name` when it processes HTML; your
  explicit hidden input is still needed for AJAX bodies.
- Every field the client sends must exist (by `name`) in the detected form, or it's dropped.
- Select/checkbox values are sent as strings; multi-select = repeated keys.
- Do not use file uploads in Phase 1 (size limits, PII risk).
- Spam: Netlify runs Akismet on submissions; honeypot catches simple bots. Optional
  `data-netlify-recaptcha="true"` adds a third-party script → needs ADR + CSP change; avoid by default.
- Submissions store PII in Netlify: collect the minimum; never ask for SSN, bank/card numbers, DOB,
  or government IDs (gemach application = interest indication only, not underwriting).
- Notifications: owner configures email notifications in Netlify UI (Forms → Form notifications).
- Phase 2: submissions are exported (CSV from Netlify UI or Forms API) and migrated by supabase-expert.

AJAX submitter (implemented in `src/lib/forms.ts` as `netlifySubmitter`; `encodeForm` adds `form-name`)
```ts
const body = encodeForm(form, data);
const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
return res.ok ? { ok: true } : { ok: false, error: `HTTP ${res.status}` };
```
Note: AJAX POST to `/` works only on Netlify (deploy preview or `netlify dev`), not `vite preview` — QA
mocks it locally.
