# Liberté Globale — Architecture (Phase 1: Netlify static)

## Decisions
| Area | Choice | Why |
|---|---|---|
| Language | TypeScript (strict) | Type-safe content model and forms |
| UI | React 19 + React Router 7 (declarative/library mode) | Matches the design export (React runtime); familiar stack |
| Build | Vite | Fast, first-class Netlify support |
| Rendering | Static prerender of every route at build time (`scripts/prerender.mjs`, SSR via `src/entry-server.tsx`) then client hydration | Real HTML for SEO (titles, descriptions, H1s, JSON-LD) and so Netlify Forms can detect forms in the deployed HTML |
| Styling | Plain CSS with design tokens (`src/styles/`) reproducing the Apple-style glass design | No runtime CSS-in-JS, small bundle, easy to theme |
| Content | Typed data modules in `src/content/` | Copy edits never touch layout code; future CMS/Supabase swap |
| Forms | Netlify Forms (POST urlencoded to `/`), honeypot + required fields, via `src/lib/forms.ts` `FormSubmitter` interface | Works with zero backend now; a Supabase submitter can replace it later without touching pages |
| Hosting | Netlify (`netlify.toml`): build `npm run build`, publish `dist`, security headers, 301 redirects from old Wix URLs, custom 404 | User deploys manually from GitHub |
| Phase 2 | Supabase (Postgres + RLS, Edge Functions) — design only in `docs/supabase-plan.md` and `supabase/` drafts; NOT wired in Phase 1 | Per owner instruction |
| Tests | Vitest + Testing Library (unit), Playwright smoke test of the built `dist` | QA gate before push |

## Routes
`/` Home · `/vision` · `/about` · `/leadership` · `/approach` · `/companies` · `/services` · `/join` · `/contact` · `/donate` · `/faq` · `/gemach` (loan application) · `/bank` (Bank & Payments waitlist) · `/events` · `/news` · `/privacy` · `/terms` · 404

## Directory layout
```
design/            original design export (source of truth for visuals) — pages/, components/, notes/
docs/              research.md, ARCHITECTURE.md, supabase-plan.md, DEPLOY.md, QA/security reports
public/            favicon, og images, robots.txt (sitemap generated at build)
scripts/           prerender.mjs (SSR -> static HTML + sitemap.xml)
src/
  app/             App.tsx (routes), Layout
  components/      Nav, Footer, Glass, Button, Section, Seo, forms/*
  content/         site.ts, pages copy, companies, services, sectors, faq ...
  lib/             forms.ts (FormSubmitter), seo.ts (meta + JSON-LD)
  pages/           one file per route
  styles/          tokens.css, global.css
  entry-client.tsx entry-server.tsx
supabase/          Phase 2 drafts (migrations, functions) — not deployed
.claude/agents     the agent team; .claude/skills — their skills
```

## Conventions
- Each page exports a component and a `meta` object `{ title, description, path, ogImage? }` registered in `src/app/routes.tsx`.
- One `<h1>` per page. Every image has alt text. All interactive elements keyboard accessible; color contrast WCAG AA.
- No secrets in the repo. No third-party scripts other than Google Fonts (Inter) in Phase 1.
- Copy must not invent facts: unverified items are marked `TODO(verify)` in content files.

## Tooling notes (added during build)
- **Lint:** ESLint 10 flat config (`eslint.config.js`) with type-aware typescript-eslint, react-hooks and jsx-a11y. typescript-eslint does not yet support TypeScript 7, so ESLint alone loads `@typescript/typescript6` via a resolver hook in `eslint.config.js`; `tsc` 7 remains the type checker. Remove the hook and the `overrides` in package.json once typescript-eslint supports TS 7.
- **CSP:** no inline styles or scripts. Never use `style={{}}`; JSON-LD data blocks are allowed.
- **Trailing slashes:** `scripts/prerender.mjs` writes `dist/_redirects` with 200 rewrites so `/vision` and `/vision/` both serve without a redirect.
- **Release gate:** `npm run check` (typecheck → lint → build → Vitest → Playwright smoke `scripts/smoke.mjs`).
