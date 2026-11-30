---
name: orchestrate-build
description: Workflow for leading the Liberté Globale website build team — routing work to the right agent, sequencing architect → builders (with SME content) → QA + security gates → owner sign-off, writing handoffs, and applying the Definition of Done. Use when planning, assigning, or checking the status of any piece of work on this site.
when_to_use: "plan the next step", "who should do this", "assign this task", "what's left before launch", "is this done", any multi-agent work on the eason repo.
---

# Orchestrate the build

Source of truth: `docs/ARCHITECTURE.md`. Every task, handoff and review is checked against it.
If a request conflicts with it, stop and route to **architect** for an ADR before anyone builds.

## Phase guardrails (non-negotiable)
- Phase 1 = static Vite + React 19 + TypeScript (strict) + React Router 7 (declarative), every route
  prerendered to HTML, deployed **manually** to Netlify from GitHub.
- Forms go through `src/lib/forms.ts` `FormSubmitter` → Netlify Forms. **No Supabase client, keys,
  env vars, or network calls in Phase 1.** Supabase work is plan/draft only (`docs/supabase-plan.md`, `supabase/`).
- No third-party scripts except Google Fonts (Inter). No secrets in the repo.
- Copy never invents facts. Unverified items stay `TODO(verify)` and are listed for the owner.

## Roster and routing
See [ownership.md](ownership.md) for the full file-ownership map. Quick routing:

| Work | Agent |
|---|---|
| Route list, rendering/prerender approach, content model, FormSubmitter contract, any change to ARCHITECTURE.md | architect |
| tsconfig, lint, content/form types, type errors | typescript-expert |
| Components, pages, router, SSR/hydration, translating `design/*.dc.html` | react-expert |
| Tokens, glass styling fidelity, responsive, WCAG 2.2 AA | ux-accessibility-designer |
| netlify.toml, headers/CSP, redirects, Netlify Forms, 404, deploy docs | netlify-expert |
| Phase 2 database/RLS/Edge Functions plan (no wiring) | supabase-expert |
| Typecheck/tests/build/smoke/SEO-structure gate → docs/QA-REPORT.md | qa-engineer |
| Headers, form abuse, deps, secrets, privacy gate → docs/SECURITY-REPORT.md | security-engineer |
| Services, companies, IB/M&A/ECM/DCM, merchant banking, consulting copy | capital-markets-advisor |
| Gemach, Bank & Payments, CDFI/co-op, lending cautions | community-finance-expert |
| Donate, 501(c)(3) language, privacy/terms basics | nonprofit-philanthropy-expert |
| Voice, SEO meta, home/vision/about/leadership/join/events/news, imagery guidance | brand-community-strategist |

## Standard sequence
1. **Intake** — restate the request, list affected routes/files, identify the owning agents. Check ARCHITECTURE.md.
2. **Architecture** — if structure, routes, rendering, content model or form contract change → architect writes/updates an ADR first.
3. **Content (parallel)** — SMEs draft/review copy in `src/content/` for their domain; brand-community-strategist does voice + meta pass last.
4. **Build (parallel where files don't overlap)** — typescript-expert (types first) → react-expert (components/pages) with ux-accessibility-designer (tokens, a11y) → netlify-expert (toml, forms, redirects).
5. **Gates** — qa-engineer and security-engineer run independently on the built `dist/`. Any FAIL loops back to the owning agent with the finding ID.
6. **Owner sign-off** — summarise changes, open `TODO(verify)` items, compliance flags, and the release-checklist result. The owner (not an agent) approves and deploys.

Never let two agents edit the same file in parallel. If a task needs a file another agent owns, hand off to that owner.

## Handoffs
Every delegation uses [handoff-template.md](handoff-template.md). Every returned result must state:
files changed, checks run (with output summary), open `TODO(verify)` items, and the next agent.

## Definition of Done
Apply [definition-of-done.md](definition-of-done.md) to every task before reporting it as done.
A task is not done because code was written; it is done when the DoD items for its type pass.
