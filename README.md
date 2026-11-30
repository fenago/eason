# Liberté Globale Holdings — website

Static, prerendered React + TypeScript site for Liberté Globale Holdings, deployed on Netlify (Phase 1). Supabase is planned for Phase 2 (`docs/supabase-plan.md`) and is not wired in.

## Quick start
```bash
npm ci
npm run dev        # local dev server
npm run check      # typecheck → lint → build → unit tests → browser smoke tests (the release gate)
```

## Deploy
Connect this repo in Netlify ("Import from Git"); settings come from `netlify.toml` (build `npm run build`, publish `dist`). Full steps, form setup, domain/DNS and post-deploy checks: **[docs/DEPLOY.md](docs/DEPLOY.md)**.

## Where things are
| Path | What |
|---|---|
| `src/pages/` | one file per route (17 routes + 404) |
| `src/content/` | all copy, typed — edit text here |
| `src/styles/` | Apple-style glass design system (`global.css`) + per-page CSS |
| `design/` | original design export (visual source of truth) and owner notes |
| `docs/` | research, architecture, deploy guide, QA + security reports, Supabase plan |
| `.claude/agents`, `.claude/skills` | the AI agent team that builds and reviews this site — start with `claude --agent orchestrator` |

## Give the agents context
Each agent has a knowledge folder with a one-click **Upload** button: **[.claude/knowledge/README.md](.claude/knowledge/README.md)**. Files dropped there are read by that agent (and `shared/` by all agents) before every task. The repo is public — don't upload confidential material.

## Roadmap
Checkbox roadmap with owners and launch decisions: **[docs/ROADMAP.md](docs/ROADMAP.md)**.

## Before launch (owner decisions)
Open items are tracked in `docs/QA-REPORT.md`, `docs/SECURITY-REPORT.md` and the `TODO(verify)` markers in `src/content/` — notably the proposed bank name (legal review), donation tax status, Gemach program details, advisory board names, contact details and legal review of Privacy/Terms.
