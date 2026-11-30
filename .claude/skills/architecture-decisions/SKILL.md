---
name: architecture-decisions
description: How to record and apply architecture decisions (ADRs) for the Liberté Globale site — the current Phase 1 decisions (Vite + React 19 + strict TS, React Router 7 declarative, build-time prerender + hydration, typed content modules, FormSubmitter → Netlify Forms, Netlify hosting) and the Phase 2 Supabase seam. Use when a change touches routing, rendering, the content model, forms, hosting, dependencies, or ARCHITECTURE.md.
---

# Architecture decisions

`docs/ARCHITECTURE.md` is the single source of truth. ADRs in `docs/adr/NNNN-title.md` record
*why* it changed. No agent changes structure without an accepted ADR.

## When an ADR is required
- Adding/removing/renaming a route, or changing URL shape (trailing slash, `.html`).
- Changing how pages render (prerender script, SSR entry, hydration strategy).
- Changing the content model (`src/content/` types) in a breaking way.
- Changing the `FormSubmitter` interface or adding a form.
- Adding any runtime dependency, third-party script, font, or external service.
- Anything that would pull Phase 2 (Supabase) work into Phase 1 — default answer is **no**.

Use [adr-template.md](adr-template.md). Number sequentially. Status: Proposed → Accepted / Rejected / Superseded.
After acceptance, update ARCHITECTURE.md in the same change.

## Current decisions (baseline)
See [current-decisions.md](current-decisions.md) — the contracts other agents build against
(route registry shape, page meta, content module pattern, FormSubmitter interface, prerender output).

## Review lens (apply to every proposal)
1. Does it keep every route as real prerendered HTML (SEO + Netlify form detection)?
2. Does it keep Phase 1 backend-free (Netlify Forms only)?
3. Does it keep copy out of layout code (content modules)?
4. Does it add weight (bundle, deps, third-party requests)? Justify.
5. Does it preserve the Phase 2 seam (swap the submitter, not the pages)?
6. Is it reversible? Prefer reversible.
