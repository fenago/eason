# Liberté Globale — Roadmap

GitHub renders these as checkboxes: tick them in the web editor (✏️ on this file) as items are completed.
Owners in brackets. Items marked 🔒 need Lloyd's or counsel's written decision before they go live.

## Phase 1 — Redesign & build ✅
- [x] Review all 18 pages of the original site and research the organization (`docs/research.md`)
- [x] New Apple-style glass design (design export in `design/`)
- [x] Merge 18 old pages into 10, plus 7 new pages (FAQ, Gemach, Bank & Payments, Events, News, Privacy, Terms) and a 404
- [x] React + TypeScript site, prerendered for SEO, every page with its own title, description and share image
- [x] 7 Netlify forms (join, service inquiry, donation pledge, Gemach application, bank waitlist, newsletter, event RSVP)
- [x] 301 redirects from every old Wix address
- [x] Security headers and strict CSP; security review passed (`docs/SECURITY-REPORT.md`)
- [x] QA gate passed — lint, build, 25 unit tests, 139 browser checks (`docs/QA-REPORT.md`)
- [x] Accessibility review (WCAG 2.2 AA contrast, keyboard, mobile, reduced motion)
- [x] Agent team (14 agents + skills) with per-agent knowledge folders and upload buttons (`.claude/knowledge/README.md`)
- [x] Phase 2 Supabase plan and drafts (`docs/supabase-plan.md`)

## Phase 2 — Review & launch (now)
### Deploy
- [ ] Connect the repo in Netlify and deploy (`docs/DEPLOY.md`) [Dr. Lee]
- [ ] Turn on form detection, Akismet spam filtering and submission email notifications in Netlify [Dr. Lee]
- [ ] Limit Netlify team access and enable 2FA [Dr. Lee]
- [ ] On the deploy preview: send a test submission for each of the 7 forms and confirm it arrives [qa-engineer]
- [ ] On the deploy preview: confirm live security headers, 404 status, `/vision` + `/vision/`, and Wix redirects [netlify-expert]
- [ ] Point liberteglobaleonline.com (and www) at Netlify; keep existing email (MX/TXT) records [Dr. Lee]
- [ ] Submit the sitemap to Google Search Console and Bing Webmaster Tools [Dr. Lee]
- [ ] Decide whether to make the GitHub repo private (then commit `docs/private/`) [Dr. Lee]
- [ ] Turn on GitHub "Keep my email address private" [Dr. Lee]

### Decisions for Lloyd / counsel before launch
- [ ] 🔒 Clear the name "The Bank of the United States" with counsel (18 U.S.C. § 709 and state "bank" rules) — or use a working name [Lloyd + counsel]
- [ ] 🔒 Confirm which entity receives donations and its tax status (501(c)(3)?) — then update donation and FAQ wording [Lloyd]
- [ ] 🔒 Confirm what the $10M donation goal funds; choose a payment processor for online giving [Lloyd]
- [ ] 🔒 Gemach program details: lending entity, eligibility, loan sizes, fees (none?), states served, licensing [Lloyd + counsel]
- [ ] 🔒 May we name BuyBlack.org as a partner, or keep "community business directory partners"? [Lloyd]
- [ ] 🔒 Which Jan 21, 2027 invitees accepted an advisory seat — written confirmation, title and photo for each [Lloyd]
- [ ] 🔒 Public contact email, phone and mailing address (old site shows a Wix placeholder phone) [Lloyd]
- [ ] 🔒 Approve publishing family members' names on the Leadership page; add Wharton MBA / Hampton BS to bio? [Lloyd]
- [ ] 🔒 Legal review of Privacy Policy and Terms of Use (governing law, retention periods, refund policy) [counsel]
- [ ] 🔒 Show the exact Advisory Board date on the Events page? [Lloyd]
- [ ] 🔒 Confirm legal entity names, states of formation and status for every company on the Companies page [Lloyd]
- [ ] Remove each `TODO(verify)` in `src/content/` as its answer comes in [orchestrator]

### Images & video (proposal in `docs/legacy-assets.md`)
- [x] 🔒 Approve the imagery plan (one video on Home, photos on Leadership, About, Gemach, Join, Services, Companies, Vision) [Dr. Lee + Lloyd]
- [ ] Get Lloyd's colour, uncropped headshot and photographer credit → Leadership page [Lloyd → apple-glass-ui-designer]
- [ ] License the home-page "Father and Son Learning" clip directly from its source stock agency (Wix-library media can't be reused off Wix) [Dr. Lee]
- [ ] License the chosen entrepreneur/community photos (farmer, mechanic, shopkeeper, basket weaver, hands in circle, collaboration) [Dr. Lee]
- [ ] License the "graphics" restored on 2026-11-30 from their source agencies (or replace) — loops: Earth from space (Vision), downtown skyline (About), boardroom presentation + greenhouse (Approach), team collaboration (Companies); stills: classical columns (Companies), city skyline at night (Leadership), financial chart + handshake (Services), hands holding up a globe (Donate). Full list: `node scripts/check-dist.mjs` LICENSE PENDING warning [Dr. Lee]
- [ ] Record license/consent for every asset in `docs/legacy-assets.md` [brand-community-strategist]
- [x] Build `<HeroVideo>` (poster, pause button, reduced-motion still, ≤3 MB) and `<Media>` components [react-expert + apple-glass-ui-designer] — `src/components/Media.tsx` (`Picture`, `HeroVideo`, `VideoFacade`), manifest `src/content/media.ts`, pipeline `scripts/process-media.py`
- [x] Cut a 60–90 s highlight of Lloyd's founder talk and add a click-to-play facade on Vision (self-hosted 1:05 cut, no CSP change) [apple-glass-ui-designer]
- [ ] Captions (WebVTT) + transcript for the founder message — WCAG 1.2.2, launch blocker [brand-community-strategist]
- [ ] Lloyd approves the 1:05 cut (0:00–1:04.9 of the Introduction); optionally move it to YouTube later (needs CSP `frame-src https://www.youtube-nocookie.com`) [Lloyd + security-engineer]
- [ ] Group selfie: consent from everyone pictured before any use [Lloyd]
- [ ] Confirm rights to the Statue of Liberty mark (appears AI-generated) — now shown as the 32/48 px brand mark in the nav and footer on every page; if not cleared, remove `brandMark` from `Nav.tsx`/`Footer.tsx` before launch [Lloyd]
- [x] Restore the original site's graphics (background loops + striking stills) on the pages that now hold the old content, in contained frames [apple-glass-ui-designer] — see "Graphics pass" in `docs/legacy-assets.md`
- [ ] Plan a half-day photo/video shoot with Lloyd, consenting advisors and real village entrepreneurs [Lloyd]
- [ ] Regenerate share images from the chosen photos [netlify-expert]

## Phase 3 — Grow
- [ ] Newsletter sign-up on every page ✅ built — start a monthly send [brand-community-strategist]
- [ ] Advisory board names, photos and bios as members confirm [brand-community-strategist]
- [ ] Events page: Advisory Board convening details and town hall schedule [brand-community-strategist]
- [ ] News & Insights: 2–3 posts a month [brand-community-strategist]
- [ ] Real testimonials from business owners served [brand-community-strategist]
- [ ] Structure diagram: which entity is the nonprofit and which are companies [nonprofit-philanthropy-expert]
- [ ] Self-host the Inter font (removes the only third-party request) [security-engineer]
- [ ] Add automated accessibility scanning (axe) to the QA gate [qa-engineer]

## Phase 4 — Platform (Supabase)
- [ ] Owner decisions in `docs/supabase-plan.md` §14 (data owner per entity, retention, staff roles, sender domain) [Lloyd + supabase-expert]
- [ ] Create Supabase staging project (Pro plan), apply `supabase/migrations/0001_init.sql`, run Security Advisor [supabase-expert]
- [ ] Deploy the `submit-form` Edge Function with captcha and rate limiting [supabase-expert + security-engineer]
- [ ] Switch forms to Supabase via `VITE_FORMS_BACKEND` with Netlify fallback; import past Netlify submissions [supabase-expert]
- [ ] Staff admin view for inquiries, Gemach applications and waitlist [react-expert]
- [ ] Bank & Payments: tech-stack session with Lloyd — P2P payments, shop-where-you-bank marketplace, card rewards [architect]
- [ ] Community business directory partnership integration [architect + community-finance-expert]
- [ ] Impact dashboard: how often each dollar circulates in the village (own measured data only) [community-finance-expert]
