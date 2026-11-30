# Definition of Done

## Every task
- [ ] Aligns with `docs/ARCHITECTURE.md` (or an accepted ADR updates it first).
- [ ] Only files the agent owns were edited (see ownership.md).
- [ ] No Supabase code, keys, env vars or SDK imports in `src/` (Phase 1).
- [ ] No secrets, tokens or personal data committed.
- [ ] No invented facts; every unverified claim is `TODO(verify)` and listed in the result.
- [ ] Result returned in the result template.

## Code tasks (types, components, pages, scripts)
- [ ] `npm run typecheck` passes (tsc strict, no `any` escapes without a comment).
- [ ] `npm run lint` passes (once typescript-expert has added the lint script/config).
- [ ] `npm run test` passes; new logic has unit tests.
- [ ] `npm run build` produces `dist/` with one prerendered HTML file per route + `404.html` + `sitemap.xml`.
- [ ] No hydration warnings in the browser console on any route.

## Page tasks (in addition)
- [ ] Page module exports `default` component and `meta` (`PageMeta` from `src/lib/seo.ts`), registered in `pages` in `src/app/routes.tsx`.
- [ ] Exactly one `<h1>`; logical heading order; every image has meaningful `alt` (or `alt=""` if decorative).
- [ ] Unique `<title>` (≤ 60 chars) and meta description (≈ 120–160 chars) present in the **prerendered** HTML.
- [ ] Matches the corresponding `design/pages/*.dc.html` at 1440px and reflows to one column at 375px.
- [ ] Keyboard reachable, visible focus, contrast WCAG 2.2 AA.
- [ ] Copy reviewed by the domain SME and the brand pass.

## Form tasks (in addition)
- [ ] Form is in the prerendered HTML with `name`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, hidden `form-name`.
- [ ] Submits via `submitter` from `src/lib/forms.ts` (AJAX, `application/x-www-form-urlencoded`, POST `/`); success + error states announced (`aria-live`).
- [ ] Collects only fields needed; privacy notice linked; no sensitive data (SSN, bank account, DOB) collected.

## Release (whole site)
- [ ] qa-engineer: `docs/QA-REPORT.md` verdict PASS.
- [ ] security-engineer: `docs/SECURITY-REPORT.md` verdict PASS (or accepted risks signed off by owner).
- [ ] release-checklist completed.
- [ ] Owner has reviewed the list of open `TODO(verify)` and compliance flags.
