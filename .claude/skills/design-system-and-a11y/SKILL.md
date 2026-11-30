---
name: design-system-and-a11y
description: The Liberté Globale Apple-style light "glass" design system (tokens for color, type scale, radii, blur, shadows, spacing; glass card, pill button, blurred orbs) and the WCAG 2.2 AA + responsive review procedure. Use when creating/editing src/styles tokens, reviewing a page's visual fidelity against design/*.dc.html, or auditing accessibility and mobile layout.
---

# Design system & accessibility

Visual source of truth: `design/pages/*.dc.html` + `design/components/*.dc.html`.
Token values extracted from the export are in [tokens.md](tokens.md). The a11y review checklist is
[wcag-checklist.md](wcag-checklist.md).

## Principles
- Light theme, `#f5f5f7` canvas, near-black text `#1d1d1f`, generous whitespace, 1180px content width.
- Frosted-glass panels over soft blurred colour orbs (blue `#8ab4ff`, violet `#c7a6ff`, teal `#7fe0d4`, peach `#ffc9a3`).
- One accent: Apple blue `#0071e3` (buttons), link blue `#0066cc` / hover `#004c99`.
- System font stack with Inter (Google Fonts) fallback; tight negative letter-spacing on display sizes.
- Pill buttons (radius 980px), cards radius 24–32px, inputs radius 12px with min-height 44px.

## Rules
- All values come from tokens (`var(--…)`); no raw hex in component CSS except in `tokens.css`.
- Glass must stay legible: text on glass needs ≥ 4.5:1 against the *worst-case* backdrop. Check over
  the orbs, not just over `#f5f5f7`. If needed, raise panel opacity (≥ 0.7) rather than darken text less.
- `#6e6e73` on `#f5f5f7` is ≈ 4.6:1 — OK for body text at 15px+, but verify on glass; don't go lighter.
- White text on `#0071e3` ≈ 4.7:1 — OK. Don't put white text on the orbs or light gradients.
- **Known design issue:** `#0071e3` *as text* on `#f5f5f7` is ≈ 4.3:1 — fails AA for normal text. The
  design uses it for 17px/600 eyebrow labels. Use `--c-link` `#0066cc` (≈ 5.1:1) or `--c-accent-strong`
  `#0058b0` for accent-coloured text; keep `#0071e3` for button backgrounds. Record as a deliberate deviation.
- Respect `prefers-reduced-motion` (no parallax/animated orbs) and `prefers-reduced-transparency`
  / `@supports not (backdrop-filter…)` → solid `rgba(255,255,255,0.92)` panels.
- Focus: visible 2px `#0071e3` outline with 2px offset on every interactive element (WCAG 2.4.7, 2.4.11).
- Targets ≥ 24×24 CSS px (2.5.8); the design's 44px inputs/buttons already exceed it — keep them.
- Responsive: mobile-first; grids use `repeat(auto-fit, minmax(min(100%, Xpx), 1fr))` so nothing
  overflows at 320–375px. Nav collapses to an accessible disclosure menu (`button[aria-expanded]`,
  focus management, Esc closes) below ~900px.
- Decorative orbs and dividers `aria-hidden="true"`.

## Review procedure (for a page or component)
1. Fidelity: compare at 1440px with the `.dc.html` (served via `python3 -m http.server` in `design/`).
   Note spacing/type/colour deviations with selector + expected token.
2. Responsive: check 375px and 768px; no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`).
3. Run the checklist in wcag-checklist.md. If Playwright + `@axe-core/playwright` are installed, run
   axe on the built page; zero serious/critical violations.
4. Output: a findings list (ID `UX-NN`, severity, selector, fix) to the owning agent; you fix tokens/global CSS yourself.
