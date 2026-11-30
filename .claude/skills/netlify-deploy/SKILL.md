---
name: netlify-deploy
description: Netlify configuration and deployment for the Liberté Globale static site — netlify.toml build settings, security headers and CSP, 301 redirects from the old Wix URLs, custom 404, Netlify Forms (detection in prerendered HTML, honeypot, AJAX urlencoded POST to "/"), and the owner's manual GitHub → Netlify deploy. Use when editing netlify.toml, redirects, headers, forms setup, or DEPLOY.md.
---

# Netlify deploy

Phase 1 is static: Netlify builds `npm run build` and publishes `dist/`. No Functions, no Edge
Functions, no Netlify Identity, no Supabase. The owner deploys manually from GitHub.

## netlify.toml skeleton
See [netlify-toml.md](netlify-toml.md) for the full annotated file (build, headers, CSP, redirects).
Key rules:
- `[build] command = "npm run build"`, `publish = "dist"`; pin Node in `[build.environment] NODE_VERSION`.
- **No SPA catch-all** (`/* /index.html 200`). Every route is a real HTML file; unknown paths must get
  `dist/404.html` (Netlify serves it automatically with status 404).
- Redirects from old Wix URLs are `status = 301`. List in [redirects.md](redirects.md).
- Decide the trailing-slash/URL shape with the architect and verify on a deploy preview that
  `/vision`, `/vision/` and old URLs all land on one canonical URL without redirect chains.

## Netlify Forms
Details and gotchas in [forms.md](forms.md). Summary:
1. Netlify parses the **deployed HTML** at build time. Because every route is prerendered, each
   `<form name="…" data-netlify="true">` must be in the prerendered HTML of at least one page.
2. Hidden input `form-name` = the form's name (required for AJAX submissions).
3. Honeypot: `netlify-honeypot="bot-field"` + a visually hidden `bot-field` input.
4. AJAX: `fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(formData).toString() })`.
5. Form detection must be enabled for the site in the Netlify UI (Forms settings) — owner action; confirm in the deploy log.
6. Field names in HTML must exactly match what the submitter sends; Netlify ignores fields not in the detected form.

## Deliverables you own
`netlify.toml`, `public/robots.txt`, `docs/DEPLOY.md` (step-by-step for the owner: connect repo, build
settings, enable form detection, set form notification emails, custom domain + HTTPS, how to roll back
via "Publish deploy" on a previous deploy), and the 404 configuration.

## Verify
- `npx netlify-cli build --offline` (optional, if installed) or `npm run build` then check `dist/`.
- `grep -l 'data-netlify="true"' -r dist/ ` lists every expected form.
- After a deploy preview: `curl -sI https://<preview>/home-1` → `301` + `location: /vision`;
  `curl -sI https://<preview>/` shows the security headers; `curl -sI https://<preview>/nope` → 404.
