# Liberté Globale — agent team

A Claude Code subagent team for rebuilding the Liberté Globale Holdings website. Every agent aligns
with [`docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md): **Phase 1** is a static Vite + React 19 +
strict TypeScript + React Router 7 site, prerendered per route, with Netlify Forms, deployed manually
to Netlify from GitHub. **Supabase is Phase 2 — planned only, never wired in now.**

Agents live in `.claude/agents/<name>.md`; their skills in `.claude/skills/<skill>/SKILL.md` (preloaded
via each agent's `skills:` frontmatter). Claude Code picks up edits to these folders automatically.

## How to use

- **Talk to the team lead directly:** `claude --agent orchestrator` — then just describe what you want
  ("build the Donate page", "get us ready to launch"). It plans, delegates and reports back.
- **From a normal session:** ask Claude to "use the `<agent>` agent to …", e.g.
  - "Use the qa-engineer agent to run the QA gate and write docs/QA-REPORT.md"
  - "Use the security-engineer agent to review headers and forms before release"
  - "Use the react-expert agent to build /vision from design/pages/Vision.dc.html"
  - "Use the community-finance-expert agent to review the Gemach page copy"
  - or mention it: `@agent-qa-engineer run the gate`.
- **Skills on their own:** any session can run a skill by name, e.g. `/release-checklist`, `/qa-gate`.

## Roster

| Agent | Role | Owns (writes) | Skills | Tools |
|---|---|---|---|---|
| `orchestrator` | Team lead; routes, sequences, enforces Definition of Done, owner sign-off | `docs/PLAN.md`, `docs/STATUS.md` | orchestrate-build, release-checklist | Agent (team only), read/write, Bash |
| `architect` | ARCHITECTURE.md, ADRs, routing, prerender, content model, FormSubmitter seam | `docs/ARCHITECTURE.md`, `docs/adr/**`, route/forms contracts | architecture-decisions | read/write, Bash, web |
| `typescript-expert` | Strict TS, tsconfig, ESLint, content/form types | `tsconfig*`, `eslint.config.*`, `src/content/types.ts`, `src/types/**` | typescript-standards | read/write, Bash |
| `react-expert` | React 19 / Router 7 / Vite, SSR + hydration, `.dc.html` → components | `src/components`, `src/pages`, `src/app`, entries, `scripts/prerender.mjs`, `src/lib/seo.ts`, netlifySubmitter | design-to-react, react-patterns | read/write, Bash |
| `ux-accessibility-designer` | Glass design system fidelity, responsive, WCAG 2.2 AA | `src/styles/**` | design-system-and-a11y | read/write, Bash |
| `netlify-expert` | netlify.toml, headers/CSP, Wix 301s, Netlify Forms, 404, deploy guide | `netlify.toml`, `public/robots.txt`, `docs/DEPLOY.md` | netlify-deploy | read/write, Bash, web |
| `supabase-expert` | **Phase 2 plan only**: schema, RLS, Edge Functions, migration, SupabaseSubmitter | `docs/supabase-plan.md`, `supabase/**` | supabase-phase2 | read/write, web (no Bash, no Supabase MCP) |
| `qa-engineer` | Gate: typecheck, lint, Vitest, build, dist checks, Playwright smoke, mobile | tests, test config, `scripts/check-dist.mjs`, `docs/QA-REPORT.md` | qa-gate | read, Bash, write tests/report |
| `security-engineer` | Gate: headers/CSP, form abuse, PII, deps, secrets, privacy, links | `docs/SECURITY-REPORT.md` only | security-review-web | read-only + Bash + Write (report) |
| `capital-markets-advisor` | IB, M&A, ECM/DCM, merchant banking, consulting copy | `src/content/services.ts`, `companies.ts`, `sectors.ts`, approach | capital-markets-content | read/write content, web |
| `community-finance-expert` | CDFIs, co-op economics, Gemach, Bank & Payments, lending/banking cautions | `src/content/gemach.ts`, `bank.ts`, lending FAQ | community-finance-content | read/write content, web |
| `nonprofit-philanthropy-expert` | Donations, 501(c)(3)/tax language, solicitation registration, privacy/terms | `src/content/donate.ts`, `privacy.ts`, `terms.ts`, donation FAQ | nonprofit-fundraising-content | read/write content, web |
| `brand-community-strategist` | Voice, storytelling, SEO meta/keywords, events/news, imagery; final copy pass | `src/content/site.ts`, home/vision/about/leadership/join/events/news copy, all page meta | brand-voice-and-seo | read/write content, web |

Full file-ownership map: `.claude/skills/orchestrate-build/ownership.md`. `design/**` is read-only for everyone.

## Workflow

```
owner request
   │
   ▼
orchestrator ── intake: routes/files affected, owners, check ARCHITECTURE.md
   │
   ├─► architect ── ADR + contracts (only if structure/routes/rendering/forms/deps change)
   │
   ├─► SMEs (parallel, own content files) ── capital-markets · community-finance · nonprofit
   │        └─► brand-community-strategist ── voice + SEO meta pass
   │
   ├─► typescript-expert ── types/schemas
   ├─► react-expert ⇄ ux-accessibility-designer ── components, pages, tokens, a11y
   ├─► netlify-expert ── netlify.toml, redirects, forms, DEPLOY.md
   │
   ├─► qa-engineer ─┐ (parallel gates on built dist/)
   ├─► security-engineer ─┘  FAIL → back to owning agent → re-run
   │
   ▼
orchestrator ── release-checklist → summary to owner (changes, evidence, TODO(verify), compliance flags)
   │
   ▼
owner reviews and deploys manually from GitHub in Netlify
```

(supabase-expert works off the critical path on the Phase 2 plan.)

## Ground rules for every agent
1. `docs/ARCHITECTURE.md` wins; structural changes need an ADR from the architect first.
2. Stay within your files; hand off everything else through the orchestrator.
3. **Never invent facts.** Unverified names, numbers, licences, partners, dates, entity status →
   `TODO(verify)` in content (never shown as literal "TODO" on the public site).
4. **Flag compliance** (`// COMPLIANCE:`) — bank naming, lending wording, 501(c)(3)/tax-deductibility,
   securities/broker-dealer language — for the owner's counsel; agents don't decide legal questions.
5. No Supabase, no secrets, no third-party scripts beyond Google Fonts in Phase 1.
6. Every result reports files changed, checks run with evidence, open TODO(verify) items and the next agent.

## Definition of Done (summary)
Typecheck + lint + tests + build pass; one h1, unique title/description and meta registered per page;
forms present in prerendered HTML with Netlify attributes and honeypot; WCAG 2.2 AA and 375px layout
pass; SME + brand review done; QA and security verdicts PASS for releases; owner has the list of open
`TODO(verify)` and compliance flags. Full version: `.claude/skills/orchestrate-build/definition-of-done.md`.


## Added: apple-glass-ui-designer
Visual designer for Apple-style glassmorphism (materials, type, motion, imagery/video behind glass). Skill: `apple-glass-ui`. Pairs with **ux-accessibility-designer** (accessibility has final say). Invoke: "use the apple-glass-ui-designer agent to polish the Home hero".


## Knowledge folders (upload context)
Every agent reads `.claude/knowledge/shared/` and `.claude/knowledge/<agent-name>/` before each task. Upload buttons for each folder: [../knowledge/README.md](../knowledge/README.md). Regenerate buttons/folders after adding an agent: `node scripts/knowledge-buttons.mjs <branch>`.
