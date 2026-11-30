# File ownership map

Paths follow `docs/ARCHITECTURE.md`. If a path doesn't exist yet, the owner creates it.
"Reviews" = may comment and propose diffs, but the owner applies them.

| Path | Owner | Reviews |
|---|---|---|
| `docs/ARCHITECTURE.md`, `docs/adr/*` | architect | orchestrator |
| `src/app/routes.tsx` (route + meta registry), `src/app/App.tsx` route table | architect (shape), react-expert (implementation) | typescript-expert |
| `src/lib/forms.ts` — `FormSubmitter` interface | architect (contract) | typescript-expert, supabase-expert |
| `src/lib/forms.ts` — `NetlifySubmitter` implementation | react-expert | netlify-expert, security-engineer |
| `tsconfig*.json`, `eslint.config.*`, `src/content/types.ts`, `src/types/**` | typescript-expert | architect |
| `src/components/**`, `src/pages/**`, `src/app/Layout*`, `src/entry-client.tsx`, `src/entry-server.tsx`, `scripts/prerender.mjs` | react-expert | ux-accessibility-designer, typescript-expert |
| `src/lib/seo.ts` (meta + JSON-LD helpers) | react-expert | brand-community-strategist (values), qa-engineer |
| `src/styles/tokens.css`, `src/styles/global.css` | ux-accessibility-designer | react-expert |
| `netlify.toml`, `public/robots.txt`, `public/_headers` (if used), `docs/DEPLOY.md` | netlify-expert | security-engineer |
| `docs/supabase-plan.md`, `supabase/**` (drafts, never deployed in Phase 1) | supabase-expert | architect, security-engineer |
| `vitest.config.*`, `playwright.config.*`, `tests/e2e/**`, `scripts/check-dist.*`, `docs/QA-REPORT.md` | qa-engineer | — |
| Unit tests next to code (`*.test.ts(x)`) | the code's owner | qa-engineer |
| `docs/SECURITY-REPORT.md` | security-engineer | — |
| `src/content/services.ts`, `companies.ts`, `sectors.ts`, approach copy | capital-markets-advisor | brand-community-strategist |
| `src/content/gemach.ts`, `bank.ts`, lending/banking FAQ entries | community-finance-expert | brand-community-strategist |
| `src/content/donate.ts`, `privacy.ts`, `terms.ts`, donation/tax FAQ entries | nonprofit-philanthropy-expert | brand-community-strategist |
| `src/content/site.ts` (name, taglines, nav labels, footer), home/vision/about/leadership/join/events/news copy, every page `meta.title`/`meta.description` | brand-community-strategist | relevant SME for facts |
| `docs/research.md` | shared; append-only with author tag | — |
| `design/**` | nobody — read-only source of truth | — |
| `package.json` dependencies | react-expert (runtime), typescript-expert (types/lint), qa-engineer (test deps) — orchestrator approves additions | security-engineer |
