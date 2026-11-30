---
name: qa-gate
description: Quality gate for the Liberté Globale static site — runs typecheck, lint, Vitest unit tests and the production build, then inspects the prerendered dist/ (every route present, title/description/canonical, exactly one h1, alt text, internal links resolve, Netlify forms present in static HTML, no Supabase), runs a Playwright smoke test including a 375px mobile layout check, and writes docs/QA-REPORT.md with a PASS/FAIL verdict. Use before any release or after significant changes.
---

# QA gate

Run in order; stop and report on the first hard failure in steps 1–4 (later checks depend on a build).
Full checklist with IDs: [checklist.md](checklist.md). Report format: [report-template.md](report-template.md).

## 1. Install & static checks
```bash
npm ci
npm run typecheck
npm run lint                 # if no lint script exists yet: record QA-03 FAIL "script missing" → typescript-expert
npm test                     # currently `vitest run`
```
Read `package.json` scripts first — they are the source of truth (e.g. `build` already runs typecheck,
client build, SSR build and `scripts/prerender.mjs`; `test:e2e` currently runs `scripts/smoke.mjs`;
`check` runs build + test + e2e).

## 2. Build
```bash
rm -rf dist && npm run build
```
Expect one HTML per route (see ARCHITECTURE.md routes), `404.html`, `sitemap.xml`, `robots.txt`.

## 3. Static HTML inspection (no browser needed)
Use the script in [check-dist.mjs](check-dist.mjs) (copy to `scripts/check-dist.mjs` if not present;
you own that file, and `scripts/smoke.mjs`) — `node scripts/check-dist.mjs`. It checks per HTML file: `<title>` present/unique,
meta description present/unique, canonical, exactly one `<h1>`, `<img>` without `alt`, internal
`href`s resolve to a file in dist (or a known redirect), forms with `data-netlify="true"` + hidden
`form-name`, `lang` attribute, no inline `style=`, no `TODO` text visible, and that no file mentions `supabase`.

## 4. Browser smoke (on built dist)
Run `npm run test:e2e` (existing `scripts/smoke.mjs`) first. Where it doesn't cover the items below,
add Playwright (`@playwright/test`, ADR-free as a devDependency you own):
- `playwright.config.ts` `webServer: { command: 'npx vite preview --port 4173 --strictPort', url: 'http://localhost:4173' }`.
- `tests/e2e/smoke.spec.ts`, for every route: status 200, h1 visible, no console errors (incl. hydration
  and CSP), nav links work, footer present.
- Mobile project (`viewport 375×812`): `scrollWidth <= innerWidth` on every route, nav menu opens with keyboard.
- Forms: fill and submit with `page.route('/', …)` mocked to 200 → success message announced; mocked
  500 → error message, input retained. (Real Netlify submission is checked on a deploy preview by the owner.)
- Unknown URL `/does-not-exist` — `vite preview` may not serve 404.html; verify 404 content renders
  and note that the true 404 status is checked on Netlify.
- Optional: `@axe-core/playwright` — zero serious/critical violations.

## 5. Report
Write `docs/QA-REPORT.md` from the template: date, commit SHA, each check ID with PASS/FAIL/N/A and
evidence (command + short output), failures with owner agent and reproduction, verdict.
Verdict PASS only if no FAIL in checks marked **blocking**.

## Constraints
- You own tests/config listed in the ownership map and the report — don't fix app code; file findings
  (`QA-NN`) to the owning agent via the orchestrator.
- Never weaken a test to make it pass. Never mark PASS without running the command.
