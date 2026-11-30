# QA Report: Liberté Globale site

- Date: 2026-11-30 · Commit: `8cf060edd8089985500b4259058d4c1b079d0908` (`8cf060e`) · Run by: qa-engineer
- Verdict: **PASS** (no blocking check fails)

## Summary
I ran the full gate twice on a tree that other agents were still changing. Lint, CSS and the 404 page
were all edited during the session. This report covers only the final run, done at `8cf060e`. During
that run another agent left one uncommitted 2-line change in `src/styles/global.css`, so the build may
include it. All 17 routes plus `404.html` were built. The static HTML checks were run, and a Playwright
smoke test was run at 1280px and 375px: 139 assertions passed and 0 failed. All 7 Netlify forms were
submitted against a mocked `POST /`, once returning 200 and once returning 500.

The first run found two blocking problems: `npm run lint` did not exist yet (QA-03), and the 404 page
showed placeholder copy, "Placeholder — to be built from the design." (QA-15/QA-21). Both were fixed by
their owners during the session (lint in `924e069`, the 404 page in `fb51c7c`), and the final run
confirms both fixes. Two non-blocking observations remain (see Findings).

## Results
| ID | Result | Evidence |
|---|---|---|
| QA-01 | PASS | `npm ci` → "found 0 vulnerabilities", exit 0. `package-lock.json` is tracked; the lockfile changed in `01b9fe8` (ESLint deps) and I re-ran `npm ci` on it. |
| QA-02 | PASS | `npm run typecheck` (`tsc --noEmit`) exit 0, no output. |
| QA-03 | PASS | `npm run lint` (`eslint .`) exit 0, no problems. First run: **FAIL**, the script was missing ("Missing script: lint"). typescript-expert added it in `01b9fe8`/`924e069`. |
| QA-04 | PASS | `npm test` (`vitest run`): 2 files, 24 tests passed. |
| QA-05 | PASS | `rm -rf dist && npm run build` exit 0: 17 routes prerendered, plus `404.html`, `sitemap.xml`, `robots.txt` and `_redirects` (18 HTML files). |
| QA-06 | PASS | `node scripts/check-dist.mjs`: every page has a title and all titles are unique. The longest is `/services` at 58 visible characters; the earlier "> 60" warning was a false positive from `&amp;` being counted, and the check now decodes entities and fails on > 60. |
| QA-07 | PASS | check-dist: every page has a description and all are unique, 143–160 visible chars on indexable pages (the check enforces 50–160). |
| QA-08 | PASS | check-dist: exactly one `<h1>` in each of the 18 HTML files. Smoke: one visible h1 per route at both viewports. |
| QA-09 | PASS | check-dist: canonical, `og:title` and `og:description` are on every indexable page, with no warnings. |
| QA-10 | PASS | check-dist parses every `application/ld+json` block. Home has `"@type":"Organization"` and it parses. |
| QA-11 | PASS | check-dist: no `<img>` without `alt`. |
| QA-12 | PASS | check-dist: every internal `href` resolves to a file in dist or to a netlify.toml redirect. Smoke: all 16 unique footer links return 200 and all 9 main nav links navigate. |
| QA-13 | PASS | check-dist: every `<form>` has `data-netlify="true"`, a `name`, a hidden `form-name` and `netlify-honeypot`. Smoke (live DOM after hydration): `join-village`, `service-inquiry`, `donation-pledge`, `gemach-application`, `bank-waitlist`, `event-rsvp` and `newsletter` (footer and /news) are all present with the correct name at both viewports. |
| QA-14 | PASS (note) | `grep -rni supabase dist package.json` → none. `src/` has one hit, a doc comment at `src/lib/forms.ts:4` naming the Phase 2 seam. It has no import, dependency or code, which matches SEC-14. See observation O-2. |
| QA-15 | PASS | check-dist (strengthened: TODO, FIXME, lorem ipsum, "placeholder", "to be built") → no hits. First run: **FAIL**, `dist/404.html` showed "Placeholder — to be built from the design." (`src/pages/NotFound.tsx:12`). react-expert fixed it in `fb51c7c`. |
| QA-16 | PASS | `grep -rlE ' style="' dist` → none. |
| QA-17 | PASS | `node scripts/smoke.mjs <dist snapshot>`: all 17 routes at 1280 and at 375 return 200, have one visible h1, the main nav and a footer, and log zero console errors, page errors or hydration warnings. The local server sends the production CSP from netlify.toml. `/vision/` returns 200. Desktop nav: all 9 links navigate client-side. Form submits log no console errors. |
| QA-18 | PASS | At 375×812, `scrollWidth` is 375 and `innerWidth` is 375 on all 17 routes. Mobile menu: the toggle is visible and the menu hidden when closed. Tab reaches the toggle, Enter opens it (`aria-expanded=true`, links visible), Tab+Enter on the first link goes to /vision and closes the menu, and all 9 links work by tap. |
| QA-19 | PASS | All 7 forms (newsletter, join-village, service-inquiry, donation-pledge, gemach-application, bank-waitlist, event-rsvp). With a mocked 200 on `POST /`, a `role=status aria-live=polite` success message appears, the body is `application/x-www-form-urlencoded` with the right `form-name`, and `bot-field` is not sent. With a mocked 500, `role=alert` shows "Request failed (500)" and the email field keeps its value. |
| QA-20 | PASS | `sitemap.xml` has 17 `<loc>`, one per indexable route, and no 404 entry (`404.html` is `noindex`). check-dist cross-checks the sitemap against the routes. |
| QA-21 | PASS | Smoke: `/does-not-exist` returns status 404 from the Netlify-like local server, shows one h1 ("This page has moved on.") and has a link home in `<main>`. First run: **FAIL**, it showed placeholder copy with no home link (fixed in `fb51c7c`). |
| QA-22 | N/A | `@axe-core/playwright` is not installed. I did not add it so I would not change `package.json` while other agents were editing it. Recommended next run. |
| QA-23 | PASS (N/A) | No `target="_blank"` links in dist. |
| QA-24 | PASS | 16 `[[redirects]]` in netlify.toml: each `from` appears once, all are 301, none points at another redirect (no chains), none shadows a live route (`/services` is deliberately not redirected, per DEPLOY.md), and every target is a live route. Matches the DEPLOY.md §4 table. `_redirects` holds the 16 trailing-slash `200!` rewrites. |

### Commands (final run, at `8cf060e`)
```
npm ci                          → exit 0, 0 vulnerabilities
npm run typecheck               → exit 0
npm run lint                    → exit 0
npm test                        → 24/24 passed
rm -rf dist && npm run build    → exit 0, 18 HTML + sitemap.xml + robots.txt + _redirects
cp -r dist <scratch>/dist       (snapshot: dist/ was being rebuilt by other agents mid-run)
node scripts/check-dist.mjs <scratch>/dist → "Checked 18 HTML files", exit 0
node scripts/smoke.mjs <scratch>/dist      → "139 passed, 0 failed", exit 0
```
`npm run test:e2e` runs `node scripts/smoke.mjs` against `dist/` by default. The optional argument
points it at another directory.

## Findings
### QA-03: `lint` script missing (blocking), RESOLVED
- Where: `package.json` scripts, first run
- Repro: `npm run lint` → "Missing script: lint"
- Resolved: `eslint.config.js` and the `lint` script were added (`01b9fe8`, `924e069`); `npm run lint` now exits 0.
- Owner: typescript-expert

### QA-15 / QA-21: 404 page showed placeholder copy and had no link home (blocking), RESOLVED
- Where: `src/pages/NotFound.tsx:12` (first run), rendered into `dist/404.html`
- Repro: `node scripts/check-dist.mjs` → `FAIL 404.html: visible unfinished/placeholder text: "Placeholder — to be built from the design."`; the smoke test at `/does-not-exist` found `homeLinks=0`
- Resolved in `fb51c7c` ("real 404"): the page now has the heading "This page has moved on." and links to /, /companies and /contact.
- Owner: react-expert

### O-1: Escape does not close the open mobile menu (non-blocking)
- Where: `src/components/Nav.tsx:21-27` (the toggle only has an `onClick`; there is no Escape/keydown handler)
- Repro: at 375px, open the menu, then press Escape. `aria-expanded` stays `true` (smoke reports `INFO mobile menu: Escape closes menu = false`).
- Expected: Escape closes the disclosure and returns focus to the toggle. This is a common pattern for disclosure menus, but WCAG does not strictly require it. The menu is keyboard-operable (QA-18 passes).
- Owner: ux-accessibility-designer (spec) → react-expert

### O-2: Phase 2 comment names Supabase in `src/` (non-blocking)
- Where: `src/lib/forms.ts:4`, `* Phase 2: swap in a SupabaseSubmitter …`
- The checklist's literal grep (`supabase` in src) matches this comment. It is documentation of the planned seam, with no code or dependency, and the security review accepted it (SEC-14). Rewording it to "Phase 2 backend submitter (see docs/supabase-plan.md)" would make the grep invariant hold literally.
- Owner: typescript-expert (optional)

### O-3: jsdom noise in unit tests (non-blocking)
- `npm test` prints "Not implemented: Window's scrollTo() method" 21 times, from `src/app/Layout.tsx:10`. The tests still pass. Recommended fix: stub `window.scrollTo` in `tests/setup.ts` (test infrastructure owned by qa-engineer). This was not done in this run because `tests/` was being edited concurrently.

## Test infrastructure changed by qa-engineer
- `scripts/smoke.mjs` (new). It uses the global Playwright and a Netlify-like static server: `/route` and `/route/` serve `dist/route/index.html`, unknown URLs get `404.html` with status 404, and it sends the production CSP minus `upgrade-insecure-requests`. Google Fonts requests are fulfilled locally so the run does not depend on the network.
- `scripts/check-dist.mjs` (copied from the skill, then strengthened):
  - title and description lengths are counted after decoding entities, and failing them is now an error
  - added og:title/og:description checks, a JSON-LD parse check, sitemap coverage and a robots.txt check
  - the placeholder-text check is broader

## Not tested / limitations
- **Real Netlify form capture.** POSTs were intercepted with `route.fulfill`. The owner must submit each of the 7 forms on a deploy preview and confirm the submissions appear under Netlify → Forms. That also confirms form detection in the deployed HTML.
- **True 404 status and `_redirects` and `netlify.toml` behaviour.** The local server only imitates Netlify. On the deploy preview, check that `/does-not-exist` returns 404, that `/vision` and `/vision/` both return 200, and that each Wix path returns a single-hop 301 (`curl -sI`).
- **Production headers and CSP.** The local server sent the CSP but not HSTS. Verify the headers on the preview (see SECURITY-REPORT).
- **Accessibility.** QA-22 axe was not run, and there were no screen-reader or manual contrast checks beyond what the smoke test asserts.
- **Concurrent edits.** Other agents were editing the tree while I worked (lint, CSS, Nav, forms, 404). The final run matches `8cf060e` plus a 2-line uncommitted change to `src/styles/global.css`. Re-run `npm run check` once the tree settles before release.
