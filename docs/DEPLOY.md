# Deploying liberteglobaleonline.com to Netlify

Phase 1 is a fully static site: `npm run build` prerenders every route to `dist/<route>/index.html`
(plus `dist/404.html`, `dist/sitemap.xml` and `dist/_redirects`). Netlify serves `dist/` from its CDN.
No serverless functions, no environment variables and no secrets are needed. Forms use Netlify Forms.

All Netlify settings that can live in code are in [`netlify.toml`](../netlify.toml):

| Setting | Value |
|---|---|
| Build command | `npm run build` (typecheck, client build, SSR build, prerender) |
| Publish directory | `dist` |
| Node version | 22 (`NODE_VERSION` in `netlify.toml`, also `.nvmrc`) |
| Redirects | 16 × 301 from old Wix URLs (`netlify.toml`) + generated trailing-slash rewrites (`dist/_redirects`) |
| Headers | HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; immutable cache for `/assets/*` |
| 404 | `dist/404.html`, served automatically by Netlify with a real 404 status (no SPA catch-all) |

---

## 1. Connect the GitHub repository

1. Push the repository to GitHub (the `main` branch is the production branch).
2. Sign in at <https://app.netlify.com> → **Add new site** → **Import an existing project** → **Deploy with GitHub**.
3. Authorize the Netlify GitHub app and select this repository (grant it access to only this repo if asked).
4. On the **Review configuration** screen Netlify reads `netlify.toml`. Confirm:
   - Branch to deploy: `main`
   - Base directory: *(leave empty)*
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: *(leave empty)*
   - Environment variables: none needed in Phase 1.
5. Click **Deploy**. The first build takes about 1–2 minutes. You get a URL like `https://<random-name>.netlify.app`.
6. Optional: **Site configuration → General → Site details → Change site name** to e.g. `liberteglobale`.

Every push to `main` now redeploys automatically; pull requests get Deploy Previews.

## 2. Enable Netlify Forms

The site has these forms (all rendered into static HTML so Netlify can detect them):
`join-village`, `service-inquiry`, `donation-pledge`, `gemach-application`, `bank-waitlist`, `newsletter`, `event-rsvp`.

1. **Site configuration → Forms → Form detection → Enable form detection.**
   (New sites have it off by default. Detection happens at deploy time, so…)
2. **Trigger a new deploy** after enabling it: **Deploys → Trigger deploy → Deploy site**.
3. Check **Forms** in the site menu: each form name above should be listed (forms appear once the page containing them is deployed).
4. Spam: forms already use a honeypot field (`bot-field`) and Netlify's Akismet filtering is on automatically.
   Submissions flagged as spam appear under **Forms → (form) → Spam submissions**.

### Form notification emails

1. **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification.**
2. Event: *New form submission*. Form: pick one form or *Any form*.
3. Email to notify: the organization's inbox (add one notification per recipient/form as needed).
4. Save, then submit a test entry on the live site and confirm the email arrives (check spam folder the first time).

Netlify's free tier includes 100 form submissions/month per site; check the current plan limits under **Forms → Usage**.

> Do not change the `<form>` markup (`name`, `data-netlify`, `netlify-honeypot`, the hidden `form-name` input) — Netlify relies on it. See `src/components/forms/NetlifyForm.tsx`.

## 3. Custom domain: liberteglobaleonline.com (+ www)

The canonical host used in the sitemap, canonical tags and JSON-LD is **`https://www.liberteglobaleonline.com`**
(`SITE_URL` in `src/lib/seo.ts`). Make `www` the primary domain so the apex redirects to it.

1. **Domain management → Add a domain** → enter `liberteglobaleonline.com` → **Verify** → **Add domain**.
   Netlify adds both `liberteglobaleonline.com` and `www.liberteglobaleonline.com`.
2. **Set `www.liberteglobaleonline.com` as the primary domain** (Options → *Set as primary domain*).
   Netlify then 301-redirects the apex (and the `*.netlify.app` URL) to `https://www.…`.

### DNS — moving away from Wix

The domain is currently registered/managed at Wix. Two options:

**Option A — keep the domain registered at Wix, point DNS records to Netlify (simplest):**

1. Wix: **Domains → (domain) → Manage DNS Records** (if the domain is "connected via pointing" elsewhere, use your registrar's DNS page instead).
2. Before changing anything, **write down / screenshot all existing records** — especially **MX**, **TXT (SPF, DKIM, DMARC, Google/Microsoft verification)** and any **CNAME** used for email. Do **not** delete these, or email will break.
3. Set:
   | Type | Host | Value |
   |---|---|---|
   | A | `@` (apex) | `75.2.60.5` (Netlify load balancer — confirm the current IP shown in Netlify's *Domain management → Awaiting external DNS* panel) |
   | CNAME | `www` | `<your-site-name>.netlify.app` |
4. Remove the Wix A records / `www` CNAME that point to Wix (only those two; keep mail records).
5. Note: Wix sometimes doesn't allow editing records of a domain still attached to a Wix site. If so, first disconnect the domain from the Wix site (**Settings → Domains → … → Disconnect from site**), then edit DNS. Keep the Wix site live until DNS has switched.

**Option B — use Netlify DNS (recommended long-term):**

1. Netlify: **Domain management → (domain) → Set up Netlify DNS**. Netlify imports/creates records and shows 4 nameservers (`dns1.p0X.nsone.net` …).
2. **Re-create every mail/verification record** (MX, SPF/DKIM/DMARC TXT, etc.) in Netlify DNS *before* switching nameservers.
3. Wix: **Domains → (domain) → Advanced → Change name servers** → enter Netlify's 4 nameservers. (Or transfer the domain registration to another registrar; you don't need to.)

DNS propagation is usually minutes, up to 24–48 h. Check with `dig +short www.liberteglobaleonline.com` or <https://dnschecker.org>.

### HTTPS

1. **Domain management → HTTPS** — Netlify provisions a free Let's Encrypt certificate automatically once DNS points at Netlify. If it says "waiting on DNS propagation", wait and click **Verify DNS configuration** again.
2. HTTPS is always forced on Netlify (HTTP → HTTPS 301).
3. `netlify.toml` sends `Strict-Transport-Security: max-age=31536000; includeSubDomains`. Only add `preload` and submit to <https://hstspreload.org> once you're sure every subdomain (including mail-related ones) serves HTTPS.

## 4. Redirects from the old Wix site

All old Wix URLs 301 to their new equivalents (see `netlify.toml`):

| Old Wix URL | New URL |
|---|---|
| `/home-1`, `/home-1-1-1`, `/about-us-3` | `/vision` |
| `/about-us`, `/about-us-1` | `/about` |
| `/home-1-1`, `/about-us-2` | `/leadership` |
| `/portfolio`, `/blank`, `/services-1-1-1-2` | `/approach` |
| `/services-1-1` | `/companies` |
| `/services-1-1-1-3` | `/services` |
| `/services-1-1-1-1` | `/join` |
| `/inquiry-services-page` | `/contact` |
| `/local-dreams-global-realities`, `/donate-page` | `/donate` |

### The `/services` collision

On the old Wix site, **`/services` was the "Corporations and Affiliates" page** — whose content now lives at **`/companies`**.
On the new site, **`/services` is a live page** (the services offered), so it is **not** redirected; a redirect would hide the new page.

Consequences and what to do:

- Visitors/bookmarks/search results that pointed to the old Wix `/services` now land on the new Services page, not on Companies. That's acceptable: it's a relevant page and returns 200.
- The new Services page should include a visible link to **Companies & affiliates** (`/companies`) near the top so former visitors can find that content.
- In Google Search Console, the old `/services` URL will simply be re-crawled with new content; no action needed. Don't use the URL Removal tool on it.
- Never add `/services → /companies` to `netlify.toml`.

### Trailing slashes

Netlify normally serves a folder page (`dist/vision/index.html`) at `/vision/` and 301-redirects `/vision` → `/vision/`.
Our canonical URLs, sitemap and internal links use **no trailing slash**, so `scripts/prerender.mjs` writes
`dist/_redirects` with one forced rewrite per route, e.g. `/vision  /vision/index.html  200!`.
Result: `/vision` and `/vision/` both return 200 with the same HTML (the canonical tag says `/vision`), and the
Wix redirects land on the final URL in a single hop. New routes added to `src/app/routes.tsx` get a rule automatically.

## 5. Post-deploy checks

Run these against the live URL (or a Deploy Preview):

- [ ] `/`, `/vision`, `/services`, `/gemach`, `/bank` load; `/vision/` also loads (200).
- [ ] `/this-does-not-exist` shows the branded 404 page with HTTP status 404 (`curl -I`).
- [ ] `curl -I https://www.liberteglobaleonline.com/home-1` → `301` with `location: /vision`.
- [ ] `curl -I https://liberteglobaleonline.com/` → 301 to `https://www.liberteglobaleonline.com/`.
- [ ] Response headers include `content-security-policy`, `strict-transport-security`, `x-frame-options: DENY`.
- [ ] Browser console shows no CSP violations (DevTools → Console) on a few pages.
- [ ] Submit each form once; entries appear in **Forms** and notification emails arrive.
- [ ] <https://securityheaders.com> grade A; <https://pagespeed.web.dev> for performance.
- [ ] Share preview: paste a URL into <https://www.opengraph.xyz> or LinkedIn Post Inspector; the PNG card from `/og/*.png` should appear.

### Rolling back a bad deploy

**Deploys** → click an earlier successful deploy → **Publish deploy**. The site switches instantly to
that build. Auto-publishing is then paused (*Deploys → Stop auto publishing* banner); click
**Start auto publishing** once the fix is pushed to `main`.

## 6. Search engines

### Google Search Console

1. <https://search.google.com/search-console> → **Add property** → **Domain** → `liberteglobaleonline.com`.
2. Verify with the **DNS TXT record** Google shows (add it at Wix DNS or Netlify DNS, wherever DNS lives).
   (If the old Wix site was already verified, keep that property — history carries over.)
3. **Sitemaps** → submit `https://www.liberteglobaleonline.com/sitemap.xml`.
4. **URL Inspection** → inspect `https://www.liberteglobaleonline.com/` → **Request indexing**. Repeat for key pages.
5. Over the next weeks, watch **Pages** (indexing) and confirm old Wix URLs are reported as "Page with redirect".

### Bing Webmaster Tools

1. <https://www.bing.com/webmasters> → **Import from Google Search Console** (fastest), or add the site and verify by DNS/meta.
2. **Sitemaps** → submit `https://www.liberteglobaleonline.com/sitemap.xml`.

`robots.txt` already points to the sitemap.

## 7. Social share images

Social networks don't render SVG `og:image`s, so share images are PNG (1200×630) in `public/og/`:
`default.png` (used when a page sets no `ogImage`), plus `home`, `vision`, `companies`, `services`, `donate`, `gemach`, `bank`.
To use a page-specific image, set `ogImage: '/og/<name>.png'` in that page's `meta`.
`public/apple-touch-icon.png` (180×180) is the iOS home-screen icon.

To regenerate after a branding or title change (needs Playwright + Chromium locally; not part of the Netlify build):

```bash
node scripts/og-images.mjs   # writes public/og/*.png and public/apple-touch-icon.png — commit them
```

## 8. Phase 2: Supabase (later)

Nothing in Phase 1 talks to Supabase. When Phase 2 starts (see `docs/supabase-plan.md`):

1. **Environment variables** — Netlify: **Site configuration → Environment variables → Add a variable**:
   - `VITE_SUPABASE_URL` = `https://<project-ref>.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = the project's **anon/publishable** key (safe in the browser; protected by RLS).
   Vite inlines `VITE_*` variables at build time, so **redeploy** after adding them. Never put the
   `service_role` key in a `VITE_*` variable or anywhere in the frontend.
   Scope them to *Production* and *Deploy Previews* separately if you use a staging Supabase project.
2. **Forms** — implement a `SupabaseSubmitter` for the `FormSubmitter` interface in `src/lib/forms.ts` and switch the
   single `export const submitter = …` line. Pages don't change. Netlify Forms can stay enabled as a fallback or be turned off.
3. **CSP** — add the Supabase origin to `connect-src` in `netlify.toml`:
   `connect-src 'self' https://<project-ref>.supabase.co wss://<project-ref>.supabase.co`
   (the `wss:` entry only if Realtime is used).
4. **Edge Functions** run on Supabase, not Netlify; their secrets live in Supabase (`supabase secrets set`), not in Netlify.
5. Keep `.env` files out of git (`.env*` should be in `.gitignore`); use `.env.example` with placeholder values only.

## Local preview

```bash
npm ci
npm run build
npm run preview          # Vite static preview of dist/ (no Netlify headers/redirects)
# or, to emulate Netlify headers + redirects:
npx netlify-cli dev --offline --dir dist
```
