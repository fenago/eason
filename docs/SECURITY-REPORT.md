# Security Report — Liberté Globale site

**Date:** 2026-11-30 · **Commit:** `d925a336ba7a46a0af64dab102d06c93498695c5` (d925a33, "Build FAQ, Gemach, Bank, Events, News, Privacy and Terms pages") · **Reviewer:** security-engineer · **Verdict: PASS WITH ACCEPTED RISKS**

Built output reviewed: existing `dist/` (built at commit time; no `src/` file is newer than `dist/index.html`). 17 routes + `404.html`, `_redirects`, `sitemap.xml` (17 URLs), `robots.txt`.
Working tree: clean apart from untracked `docs/supabase-plan.md`, `scripts/check-dist.mjs`, `supabase/README.md` (scanned too: no secrets, no private names).

## Summary

No critical or high findings. The Phase 1 posture is good: a strict CSP that matches the built HTML (no inline executable scripts, no `style=` attributes, no event-handler attributes), the full set of security headers, 0 npm vulnerabilities (runtime and dev), only react / react-dom / react-router at runtime, no secrets in the tree or in history, no Supabase in `src/`, `dist/` or `package.json`, no third-party scripts, no donation card data (the donate page takes a pledge only), and all 7 Netlify forms have a honeypot and use POST.

The repo is **public**, so I checked for private data specifically. `docs/private/` is git-ignored, has never been in any commit, and none of its contents appear in the tree, the history, the design zip or `dist/`: invitee names, the family relationship, the meeting date and time, strategy quotes, Gmail sources, `fenago`. The only personal email in history is in the commit-author metadata of the owner's own GitHub upload (info).

Six medium/low items remain: no `maxlength` on single-line inputs, newsletter consent/privacy wording, required marketing consent on Join, optional street-address collection, the family names on the Leadership page (needs owner approval), and gaps in the privacy contact route. Owner sign-off items are listed under Accepted risks.

## Results table

| ID | Result | Evidence |
|---|---|---|
| SEC-01 Secrets | PASS | `git grep` for key, secret, token, password, service_role, sk_live, eyJhbGci, private-key patterns and 40+ char base64 runs: only docs, comments and `Deno.env.get(...)` names in Phase 2 drafts. `git log -p --all` for sk_live/sk_test/JWT/sb_secret_/sb_publishable_/AKIA/ghp_/xox/`<ref>.supabase.co`: no hits. `.env` and `.env.*` are ignored (`.gitignore:5-6`); no `.env*` on disk. gitleaks is not installed (manual scan only). |
| SEC-02 npm audit | PASS | `npm audit --omit=dev` → 0 vulnerabilities; `npm audit` → 0 vulnerabilities. |
| SEC-03 Runtime deps / lockfile | PASS | Runtime tree: react 19.3.1, react-dom 19.3.1 (scheduler), react-router 7.18.7 (cookie, set-cookie-parser, @types/react). `package-lock.json` is tracked, lockfileVersion 3, every `resolved` URL is registry.npmjs.org, 147 integrity hashes. |
| SEC-04 CSP | PASS | `netlify.toml:129` matches the checklist (`default-src 'self'`, `script-src 'self'`, Google Fonts only for style/font, `connect-src`/`form-action 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `object-src 'none'`), plus `img-src 'self' data:`, `manifest-src 'self'`, `upgrade-insecure-requests`. No `unsafe-inline` or `unsafe-eval`. |
| SEC-05 Other headers | PASS | `netlify.toml:123-128`: HSTS 1y + includeSubDomains, nosniff, X-Frame-Options DENY, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (camera, mic, geolocation, payment, usb denied), COOP same-origin. |
| SEC-06 Inline code in built HTML | PASS | Inline `<script>` in `dist/**/*.html`: only 22× `type="application/ld+json"`. External script: 18× `/assets/index-C2X-OTWe.js` (module). `style="` attributes: 0. `<style>` tags: 0. `on*=` handlers: 0. No iframe, embed or object. No source maps shipped. |
| SEC-07 Third parties | PASS | External origins in `dist/`: fonts.googleapis.com, fonts.gstatic.com, and the site's own canonical/og domain only. The bundle contains no external fetch targets (only React/React Router doc URLs in error strings, schema.org and w3.org namespaces). |
| SEC-08 Form hygiene | PARTIAL (F-01) | All 7 forms (`join-village`, `service-inquiry`, `donation-pledge`, `gemach-application`, `bank-waitlist`, `newsletter`, `event-rsvp`) have `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"` and a hidden `form-name`. Textareas have maxlength 1000–4000. **Single-line inputs have no maxlength.** Netlify Akismet spam filtering is on by default (confirm in UI, see Out of scope). |
| SEC-09 Sensitive PII | PASS with notes (F-04) | No SSN, DOB, account/card/routing number, government ID, income or protected-class fields. Gemach shows a "do not include SSN/account numbers" notice (`src/content/gemach.ts:79-80`). Optional street address on Join (F-04). |
| SEC-10 Privacy link / consent | PARTIAL (F-02, F-03) | A Privacy Policy link sits next to every page form (Join, Contact, Donate, Gemach, Bank, Events). Newsletter (footer, 19 pages): no privacy link or consent line inside the form; the footer column has a Privacy link. Optional update opt-ins (Gemach, Events) are unchecked by default. Join requires the marketing-email consent box to submit. |
| SEC-11 PII leakage | PASS | Forms POST to `/` with a urlencoded body (`src/lib/forms.ts:39-43`), so no GET or query-string PII. No `console.*` in `src/`. Errors show only the HTTP status or a generic network message (`src/lib/forms.ts:44-46`). The success view does not echo input (`NetlifyForm.tsx:58-65`). No localStorage, sessionStorage or cookies. |
| SEC-12 Rendering | PASS | No `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` or `document.write` in `src/`. JSON-LD is built from typed constants with `<` escaped (`src/lib/seo.ts:57`). Head attributes are escaped by `esc()` (`src/lib/seo.ts:37-39`). |
| SEC-13 External links | PASS | `dist/` has no external `<a href>` (no http(s), mailto or tel anchors). The one `target="_blank"` code path sets `rel="noopener noreferrer"` (`src/components/ui.tsx:48`). |
| SEC-14 No Supabase | PASS | `grep -rli supabase src/ dist/ package.json index.html public/` → only a comment in `src/lib/forms.ts:4` and a Phase 2 comment in `netlify.toml:121`. `supabase/` drafts are outside the `tsconfig` include and not imported. They use env-var names only, with no project ref or key. |
| SEC-15 404 | PASS (QA note) | `dist/404.html` contains no stack trace or path. Its lede is still "Placeholder — to be built from the design." (`src/pages/NotFound.tsx:12`), which is a QA/content item, not a security issue. |
| SEC-16 Redirects | PASS | All 16 `[[redirects]]` in `netlify.toml` have fixed `to` paths with 301. `dist/_redirects` has 16 fixed 200! rewrites. No splats, no placeholders, no open redirect. |
| SEC-17 Donations | PASS | The donate page has a pledge form only (name, email, amount band, frequency, message, consent). No card fields, no processor embed, no external payment link. The pledge consent says "pledge, not a payment". The privacy policy says card and bank details are not collected. |
| SEC-18 robots / private paths | PASS | `robots.txt`: `Allow: /` + sitemap. `design/`, `docs/` and `supabase/` are not in `dist/`. No "TODO", "COMPLIANCE" or "research.md" strings in `dist/` (comments are stripped). |
| Private data (public repo) | PASS with notes (F-05, F-07, F-08) | `git ls-files docs/private` → empty. `git log --all -- docs/private` → empty. `git check-ignore` → `.gitignore:14`. Searches of tree, history (`-S`), commit messages, the design zip (unpacked to scratch) and `dist/` for every invitee name, "cousin", Gmail, Venmo/Zelle quote, exact meeting date/time and `fenago` → 0 hits. Phone numbers: only the fictional 555 Wix placeholder, documented as such in `docs/research.md:200`. Emails: `contact@globalliberte.com` (public, from the old site), example.com/.org test values, and one personal address in commit-author metadata (F-07). |
| Privacy/terms vs reality | PASS with notes (F-06) | `src/content/privacy.ts:62-68` lists every form's fields accurately. It discloses Netlify hosting, form storage and logs, Google Fonts IP disclosure, and no cookies/analytics/trackers (verified: none in `dist/`). It covers retention (24 months / until unsubscribe), rights, children and processing location. Minor omissions and contact-route gaps are in F-06. Terms (`src/content/terms.ts`) cover no-securities-offer, no-lending-commitment, not-a-bank, donations, acceptable use, limitation of liability and governing law (TODO). Both are marked as drafts pending counsel. |

## Findings

### F-01 · medium · SEC-08 · single-line inputs have no `maxlength`
- **Where:** `src/components/forms/Field.tsx:41` (the `TextField` `<input>` used by every form) and `src/components/forms/NewsletterForm.tsx:15`.
- **Evidence:** `dist/` form extraction: every `text`, `email` and `tel` input has no maxlength (name, email, phone, country, address, city, state, zip, businessName). Textareas are capped.
- **Fix (react-expert):** add a `maxLength` prop to `TextField` with type-based defaults and pass it to `<input>`, for example:
  ```tsx
  const DEFAULT_MAX = { email: 254, tel: 32, url: 2048, number: 16, date: 10, text: 120 } as const;
  // ...
  maxLength={props.maxLength ?? DEFAULT_MAX[type]}
  ```
  Also add `maxLength={254}` to the newsletter email input, and `maxLength={10}` plus `inputMode="numeric"` to ZIP fields. This is client-side only; Netlify enforces its own submission size limit server-side.

### F-02 · low · SEC-10 · newsletter form has no inline consent/privacy line
- **Where:** `src/components/forms/NewsletterForm.tsx:5-18` (rendered in the footer on all 18 HTML pages).
- **Evidence:** The `newsletter` form contains only an email field and a Subscribe button. A Privacy link exists in the footer columns (`src/content/site.ts:50`) but not next to the submit button.
- **Fix:** add a small line under the input: "Monthly-ish village updates. Unsubscribe anytime. See our `<Link to="/privacy">Privacy Policy</Link>`." Wording is owned by **nonprofit-philanthropy-expert** / **brand-community-strategist**, implementation by **react-expert**. Typing an email and clicking Subscribe is an affirmative opt-in, so no checkbox is needed.

### F-03 · low · SEC-10 · Join requires consent to marketing email
- **Where:** `src/content/join.ts` `joinConsent` (`required: true`), rendered at `src/pages/Join.tsx:33`.
- **Evidence:** "I agree that Liberté Globale may email me updates…" must be ticked to submit. The form also asks for Country/Region, which invites non-US sign-ups. Under GDPR-style rules, bundling marketing consent as a condition of joining is weak consent.
- **Fix:** either make the checkbox optional (`required: false`), or reword it as an acknowledgement of what membership is ("Joining means we'll email you Village updates; you can unsubscribe anytime"). **Owner:** nonprofit-philanthropy-expert (wording), react-expert (flag).

### F-04 · low · SEC-09 · Join collects an optional home street address
- **Where:** `src/content/join.ts:21-24` (address, city, state, postal_code). A TODO(verify) is already at `src/content/join.ts:11-13`.
- **Evidence:** A street address is not needed for a membership/updates list. Country is already required.
- **Fix:** drop `address` (and possibly `postal_code`) unless the owner has a concrete use such as mailings, then update `src/content/privacy.ts:62` to match. **Owner:** brand-community-strategist / owner decision, react-expert to implement.

### F-05 · low (privacy, owner sign-off) · family names published on Leadership page
- **Where:** `src/content/leadership.ts:50`, rendered in `dist/leadership/index.html` and the JS bundle. Source: `design/pages/Leadership.dc.html:45`, `docs/research.md:74`.
- **Evidence:** The caption names the CEO's fiancée and three children by first name. The old Wix site already published this, but `docs/research.md:326` (Q13) records that reuse on the new site has **not** been approved, and the private context lists the same open question.
- **Fix:** until the owner confirms in writing, replace the caption with neutral text (for example "Lloyd with his family") or remove it. **Owner:** brand-community-strategist (copy), owner approval.

### F-06 · low · privacy policy contact route and small omissions
- **Where:** `src/content/privacy.ts:139` and `:176` (requests go through the contact form only); `:65` (Gemach list).
- **Evidence:**
  - (a) There is no monitored privacy email or mailing address yet (TODO at `:175`). The contact form's required "Service of interest" has no "Privacy request" option (`src/content/contact.ts:36`; only "Something else"). If CCPA ever applies, an online-only business must offer an email address for requests.
  - (b) The Gemach field list omits "how you heard about us" (`src/pages/Gemach.tsx:105`) and the optional updates opt-in (`:118`). The Events and Gemach update opt-ins are covered generally by the "updates you asked for" wording.
  - (c) "Access to form submissions is limited to the people who need it" is an operational promise. The owner must limit Netlify team membership and form-notification recipients, and enable 2FA.
- **Fix:** add a "Privacy request" option to `contactService.options`. Add a privacy email once one exists. Add "how you heard about us (optional)" to the Gemach line. **Owner:** nonprofit-philanthropy-expert (policy text), react-expert (option), owner (Netlify access/2FA).

### F-07 · info · personal email in public git history (commit metadata)
- **Where:** commit `50f7aa7` author field (the owner's own "Add files via upload"; prefix `soc…` at gmail.com).
- **Evidence:** This is not in any file content, only in commit metadata. GitHub already shows it on the public commit.
- **Fix:** none required. Removing it would need a history rewrite, which is not recommended. For future web uploads, enable GitHub "Keep my email addresses private" (`users.noreply.github.com`). **Owner:** repo owner.

### F-08 · info · owner-facing notes and research are public
- **Where:** `design/notes/Feedback.dc.html` ("For Lloyd · not part of the public site"), `design/notes/Roadmap.dc.html`, `docs/research.md` (open questions to the owner, a MarketScreener-sourced bio including education).
- **Evidence:** No private correspondence, contact details or invitee names. The content is from public sources plus internal planning. These files are not deployed (not in `dist/`).
- **Fix:** accept, or move them under `docs/private/` if the owner prefers to keep planning notes out of the public repo. **Owner:** orchestrator / owner.

### F-09 · info · hardening suggestions (optional)
- Self-host Inter (`/assets/fonts/*.woff2`) and remove fonts.googleapis.com and fonts.gstatic.com from `index.html:9-11` and the CSP (`netlify.toml:129`). This removes the only third-party request and the Google IP disclosure in the privacy policy. **Owner:** netlify-expert + react-expert.
- Optional headers: `Cross-Origin-Resource-Policy = "same-origin"`, and add `interest-cohort=(), browsing-topics=()` to Permissions-Policy. Add HSTS `preload` only after the apex and www are confirmed HTTPS-only. **Owner:** netlify-expert.
- JSON-LD lists "The Bank of the United States" as an `Organization` on /companies. It is described as "Proposed — not yet chartered", but the 18 U.S.C. § 709 name question is for SMEs and counsel (`community-finance-expert`), not a security call.

## Accepted risks (owner sign-off required)

| Item | Risk | Sign-off |
|---|---|---|
| F-05 family names on /leadership | Publishing family members' names (including children) without recorded approval | Owner (Lloyd), in writing, or remove before launch |
| F-03 / F-04 Join consent and address | Bundled marketing consent; optional home address collection | Owner + nonprofit-philanthropy-expert |
| F-06 privacy contact | No direct privacy email or mailing address; policy is a draft pending counsel | Owner + counsel |
| F-07 author email in history | Personal email visible in public commit metadata | Repo owner |
| F-08 internal notes public | Planning notes and research readable on GitHub | Owner |
| Google Fonts | Visitor IPs sent to Google (disclosed in policy) | Owner, or self-host per F-09 |
| Privacy/Terms drafts | Not yet reviewed by counsel (marked TODO(verify)) | Owner + counsel before launch |

## Out of scope / needs deploy preview

- **Live headers:** confirm with `curl -sI https://<deploy-preview>/` and `/vision` that the CSP and headers are served on HTML, on `404.html` and through `_redirects` rewrites. Check the browser console for CSP violations on every route, especially that Netlify's form handling and any Netlify-injected snippets are not blocked.
- **Netlify UI:** confirm form detection registered all 7 forms, spam filtering (Akismet) is enabled, form-notification recipients are correct, team members are limited, and 2FA is on.
- **Test submissions** on the preview to confirm honeypot submissions are dropped and real ones are stored.
- **gitleaks/trufflehog** are not installed here; the scan was a manual regex pass over the tree and full `git log -p --all`.
- **Phase 2 drafts** (`supabase/functions/submit-form/index.ts`, `supabase/migrations/0001_init.sql`) were not security-reviewed beyond secret scanning. Review them when Phase 2 is approved.
