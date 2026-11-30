# QA checklist (IDs used in docs/QA-REPORT.md)

| ID | Check | Blocking |
|---|---|---|
| QA-01 | `npm ci` succeeds, lockfile committed | yes |
| QA-02 | `npm run typecheck` clean | yes |
| QA-03 | `npm run lint` clean | yes |
| QA-04 | `npm run test` (Vitest) passes | yes |
| QA-05 | `npm run build` succeeds; dist has all 17 routes + 404.html + sitemap.xml + robots.txt | yes |
| QA-06 | Every page: non-empty unique `<title>` (≤ 60 chars) | yes |
| QA-07 | Every page: unique meta description (50–160 chars) | yes |
| QA-08 | Every page: exactly one `<h1>` | yes |
| QA-09 | Every page: canonical link + og:title/og:description | no |
| QA-10 | Home has valid JSON-LD Organization (parses as JSON) | no |
| QA-11 | All `<img>` have `alt` | yes |
| QA-12 | All internal links resolve (file in dist or a netlify.toml redirect) | yes |
| QA-13 | Forms present in static HTML with `data-netlify="true"`, `name`, hidden `form-name`, honeypot | yes |
| QA-14 | No "supabase" in dist or src (Phase 1) | yes |
| QA-15 | No visible "TODO" text in rendered pages | yes |
| QA-16 | No inline `style=` attributes in dist HTML (CSP) | no |
| QA-17 | Playwright: every route 200, h1 visible, zero console errors/hydration warnings | yes |
| QA-18 | Mobile 375px: no horizontal overflow; nav menu operable by keyboard | yes |
| QA-19 | Form submit success + error states (mocked) announced via aria-live | yes |
| QA-20 | sitemap.xml lists every indexable route, excludes 404 | no |
| QA-21 | 404 page renders with link home | no |
| QA-22 | axe: no serious/critical violations (if available) | no |
| QA-23 | External links with target=_blank have rel="noopener noreferrer" | no |
| QA-24 | netlify.toml redirects: each old Wix path has exactly one 301 rule, no chains, no rule shadows a live route | yes |
