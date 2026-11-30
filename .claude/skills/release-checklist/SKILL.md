---
name: release-checklist
description: Pre-release checklist for shipping the Liberté Globale static site to Netlify — verifies QA and security gates, content verification status, redirects, forms, SEO and the manual GitHub → Netlify deploy, then produces an owner sign-off summary. Use before any push intended for production or when the owner asks "are we ready to launch?".
---

# Release checklist (Phase 1, manual Netlify deploy)

Run top to bottom. Record each item as PASS / FAIL / N/A with evidence. Any FAIL blocks release
unless the owner explicitly accepts the risk in writing (note it in the sign-off).

## 1. Gates
- [ ] `docs/QA-REPORT.md` exists, dated today, verdict PASS, built from the current commit (`git rev-parse --short HEAD` matches).
- [ ] `docs/SECURITY-REPORT.md` exists, dated today, verdict PASS or owner-accepted risks listed.
- [ ] `git status` clean; branch pushed to GitHub.

## 2. Build
- [ ] `npm ci && npm run build` succeeds from clean.
- [ ] `dist/` contains an HTML file for every route in ARCHITECTURE.md (`/`, `/vision`, `/about`, `/leadership`, `/approach`, `/companies`, `/services`, `/join`, `/contact`, `/donate`, `/faq`, `/gemach`, `/bank`, `/events`, `/news`, `/privacy`, `/terms`) plus `404.html`, `sitemap.xml`, `robots.txt`.
- [ ] `grep -ri supabase dist/` returns nothing.

## 3. Netlify config
- [ ] `netlify.toml`: `command = "npm run build"`, `publish = "dist"`, Node version pinned.
- [ ] Security headers + CSP present (see security report).
- [ ] 301 redirects for every old Wix URL (list in netlify-deploy skill) resolve to the right page.
- [ ] No SPA catch-all (`/* /index.html 200`) — it would hide the 404 page.

## 4. Forms
- [ ] Every form appears in prerendered HTML with `data-netlify="true"` and a hidden `form-name`.
- [ ] Netlify UI: form detection enabled for the site (Forms settings) — owner confirms.
- [ ] After deploy: submit one test entry per form on the deploy preview; each appears in Netlify Forms; delete test entries.
- [ ] Form notification email recipient set by owner — TODO(verify) address.

## 5. Content & compliance
- [ ] `grep -rn "TODO(verify)" src/content` — list every open item for the owner. Public pages must not show the literal text "TODO"; unverified items are hidden or neutral until verified.
- [ ] SME compliance flags resolved or owner-accepted: bank name/"Bank" usage, Gemach loan wording, 501(c)(3)/tax-deductibility statements, investment/securities wording.
- [ ] Privacy and Terms pages live and linked in the footer and next to each form.

## 6. SEO
- [ ] Each page: unique title + description, one h1, canonical URL, OG tags, JSON-LD Organization on home.
- [ ] `sitemap.xml` lists canonical URLs with the production domain (TODO(verify) domain).

## 7. Deploy (owner does this)
1. Owner merges to the production branch on GitHub.
2. In Netlify: trigger deploy (or it builds from the linked repo) — check deploy log for build success and "form detected" lines.
3. Smoke check production: home, one inner page, one old Wix URL redirect, one form submit, a 404 URL.
4. Owner submits sitemap in Google Search Console and Bing Webmaster Tools.

## 8. Sign-off summary (send to owner)
```
Release <date> · commit <sha>
QA: PASS · Security: PASS (accepted risks: …)
Routes: 17 + 404 · Forms: <names> · Redirects: <n>
Open TODO(verify) needing owner input: …
Compliance flags needing counsel: …
Ready for owner deploy: yes/no
```
