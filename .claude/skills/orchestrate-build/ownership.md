# File ownership map

Paths follow `docs/ARCHITECTURE.md`. If a path doesn't exist yet, the owner creates it.
"Reviews" = may comment and propose diffs, but the owner applies them.

| Path | Owner | Reviews |
|---|---|---|
| `docs/ARCHITECTURE.md`, `docs/adr/*` | architect | orchestrator |
| `src/app/routes.tsx` (route + meta registry), `src/app/App.tsx` route table | architect (shape), react-expert (implementation) | typescript-expert |
| `src/lib/forms.ts` — `FormSubmitter` interface | architect (contract) | typescript-expert, supabase-expert |
| `src/lib/forms.ts` — `netlifySubmitter`, `encodeForm`, `readForm`, the `submitter` line | react-expert (the `submitter` swap is a Phase 2 ADR) | netlify-expert, security-engineer |
| `tsconfig*.json`, `eslint.config.*`, `src/content/types.ts`, `src/types/**` | typescript-expert | architect |
| `src/components/**`, `src/pages/**`, `src/app/Layout*`, `src/app/Seo.tsx`, `src/entry-client.tsx`, `src/entry-server.tsx`, `scripts/prerender.mjs`, `scripts/og-images.mjs` | react-expert | ux-accessibility-designer, typescript-expert |
| `src/lib/seo.ts` (`PageMeta` type + meta/JSON-LD helpers) | react-expert (`PageMeta` shape: architect + typescript-expert) | brand-community-strategist (values), qa-engineer |
| `src/styles/tokens.css`, `src/styles/global.css` | ux-accessibility-designer | react-expert |
| `netlify.toml`, `public/robots.txt`, `public/_headers` (if used), `docs/DEPLOY.md` | netlify-expert | security-engineer |
| `docs/supabase-plan.md`, `supabase/**` (drafts, never deployed in Phase 1) | supabase-expert | architect, security-engineer |
| `vitest.config.*`, `playwright.config.*`, `tests/e2e/**`, `scripts/smoke.mjs`, `scripts/check-dist.*`, `docs/QA-REPORT.md` | qa-engineer | — |
| Unit tests next to code (`*.test.ts(x)`) | the code's owner | qa-engineer |
| `docs/SECURITY-REPORT.md` | security-engineer | — |
| `src/content/services.ts`, `companies.ts`, `approach.ts` (incl. sectors) | capital-markets-advisor | brand-community-strategist |
| `src/content/gemach.ts`, `bank.ts`, lending/banking entries in `faq.ts` | community-finance-expert | brand-community-strategist |
| `src/content/donate.ts`, `privacy.ts`, `terms.ts` (create if copy is still inline in pages), donation/tax entries in `faq.ts` | nonprofit-philanthropy-expert | brand-community-strategist |
| `src/content/site.ts` (name, taglines, nav labels, footer), `home.ts`, `vision.ts`, `about.ts`, `leadership.ts`, `join.ts`, `contact.ts`, `events.ts`, news copy, every page `meta.title`/`meta.description` | brand-community-strategist | relevant SME for facts |
| `docs/research.md` | shared; append-only with author tag | — |
| `design/**` | nobody — read-only source of truth | — |
| `package.json` dependencies | react-expert (runtime), typescript-expert (types/lint), qa-engineer (test deps) — orchestrator approves additions | security-engineer |
