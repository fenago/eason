# WCAG 2.2 AA checklist (per page)

Perceivable
- [ ] 1.1.1 Every `<img>` has alt; decorative = `alt=""`/`aria-hidden`. Logos alt = organisation name.
- [ ] 1.3.1 Landmarks: one `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<footer>`. Lists are lists, tables have headers.
- [ ] 1.3.1 Headings: exactly one h1; no skipped levels.
- [ ] 1.3.5 Inputs have correct `autocomplete` (name, email, tel, street-address…).
- [ ] 1.4.3 Text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24px or ≥ 18.66px bold) — measured over glass/orbs.
- [ ] 1.4.10 Reflow at 320px, no 2-D scrolling. 1.4.11 Non-text contrast ≥ 3:1 (input borders, focus ring).
- [ ] 1.4.12 Text spacing override doesn't clip. 1.4.4 200% zoom works.
Operable
- [ ] 2.1.1 Everything works by keyboard; 2.1.2 no traps (mobile menu, dialogs).
- [ ] 2.4.1 "Skip to main content" link first in tab order.
- [ ] 2.4.2 Unique, descriptive `<title>`. 2.4.4 Link text meaningful out of context ("Read our vision", not "Click here").
- [ ] 2.4.7 / 2.4.11 Focus visible and not obscured by the sticky glass nav (`scroll-padding-top`).
- [ ] 2.5.8 Target size ≥ 24×24. 2.3.3 Respect reduced motion.
Understandable
- [ ] 3.1.1 `<html lang="en">`; French words (Liberté) fine — wrap longer non-English phrases with `lang`.
- [ ] 3.2.6 Consistent help: contact link in the same place (footer) on every page.
- [ ] 3.3.1/3.3.3 Form errors identified in text and linked; 3.3.2 labels/instructions; 3.3.7 no redundant re-entry.
Robust
- [ ] 4.1.2 Custom controls have name/role/state (`aria-expanded`, `aria-current="page"` on nav).
- [ ] 4.1.3 Form success/error messages in an `aria-live`/`role="status"` region.
