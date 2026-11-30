# Liberté Globale — project guide for Claude

Website for Liberté Globale Holdings. Phase 1: static Vite + React 19 + TypeScript site, prerendered, deployed manually to Netlify from GitHub. Phase 2 (later): Supabase — see docs/supabase-plan.md. Do not add Supabase code to `src/` until Phase 2 is approved.

## Read first
- docs/ARCHITECTURE.md — decisions, routes, layout, conventions
- docs/research.md — organization context (facts; do not invent beyond it)
- design/ — the original visual design export (source of truth for look and copy); design/notes holds the owner-facing feedback and roadmap
- .claude/agents/README.md — the agent team and workflow (start with `claude --agent orchestrator`)

## Commands
- `npm run dev` — local dev server
- `npm run build` — typecheck → client build → SSR build → prerender every route + sitemap into `dist/`
- `npm test` — Vitest unit tests
- `npm run test:e2e` — Playwright smoke test against the built `dist/`
- `npm run check` — all of the above (the QA gate)

## Rules
- Copy lives in `src/content/*.ts`; pages in `src/pages/*` are presentational and export `meta: PageMeta`. Register new pages in `src/app/routes.tsx`.
- One `<h1>` per page; unique title and 120–160 char description per page.
- Forms go through `NetlifyForm` and must have a `FormName` in `src/lib/forms.ts`.
- Never state unverified facts (licenses, tax status, names, numbers). Mark them `TODO(verify)`.
- Messaging serves community entrepreneurs with dignity; let the community focus come through voice and partners, not overt labels.
- No secrets in the repo. Keep CSP in netlify.toml in sync if adding third-party resources.
