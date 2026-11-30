---
name: design-to-react
description: How to read the design export in design/ (*.dc.html files — inline-styled HTML inside <x-dc>, <sc-for>/<sc-if> template loops, {{mustache}} bindings, <dc-import> components, and data returned by the renderVals() script) and translate it faithfully into typed React 19 components, content modules and CSS token classes. Use whenever building or updating a page or shared component from design/pages or design/components.
---

# Design export → React

The `design/` folder is the visual source of truth and is **read-only**. Read
[dc-format.md](dc-format.md) for the file format. Process for each page:

## 1. Inventory the file
```bash
f=design/pages/Main.dc.html
grep -n -E "<sc-for|<sc-if|<dc-import|<h1|<h2|<form|<img" "$f"   # structure
awk '/data-dc-script/,/<\/script>/' "$f"                          # renderVals() data
```
Record: sections in order, each `<sc-for list="{{x}}">` and its item fields, `<dc-import name="…">`
usages and their attributes (e.g. `active="home"`), headings, links, forms and fields.

## 2. Move data to content modules
- Everything returned by `renderVals()` (arrays of tiles, stats, services, people…) becomes a typed
  export in `src/content/<page>.ts` (types from typescript-expert in `src/content/types.ts`).
- Static copy written inline in the HTML (hero h1, intro paragraphs, CTA labels) also moves to the
  content module — components hold no prose.
- Computed style strings in `renderVals()` (e.g. `style: id === active ? '…' : '…'`) are **not** content:
  turn them into a state/variant prop and a CSS class (`aria-current="page"` + `.nav-link[aria-current]`).
- Links to `Something.dc.html` map to routes: `Main`→`/`, `Vision`→`/vision`, `About`→`/about`,
  `Leadership`→`/leadership`, `Approach`→`/approach`, `Companies`→`/companies`, `Services`→`/services`,
  `Join`→`/join`, `Contact`→`/contact`, `Donate`→`/donate`. Use `<Link>` for internal routes.
- Numbers, names, claims in the design are not automatically verified facts. Copy them over but tag
  anything factual (amounts, licences, partner names, people, dates) `TODO(verify)` and tell the SME.

## 3. Turn inline styles into tokens + classes
- Never ship inline `style=""` (CSP + maintainability). Map each repeated style to a token
  (`src/styles/tokens.css`, owned by ux-accessibility-designer) and a semantic class.
- Recurring patterns → shared components: `GlassCard` (rgba white bg + backdrop blur + 1px white
  border + radius 24–32px + soft shadow), `Button` (pill radius 980px; variants `primary` #0071e3,
  `glass`), `Section` (max-width 1180px, 24px gutter), `Eyebrow` (17px/600 #0071e3 label above h2),
  `BlurOrbs` (decorative `aria-hidden` blurred circles), `Nav`, `Footer`.
- `clamp()` font sizes become type-scale tokens (`--fs-display`, `--fs-h2`, …).
- Keep `-webkit-backdrop-filter` alongside `backdrop-filter`; provide an opaque fallback via
  `@supports not (backdrop-filter: blur(1px))`.

## 4. Build the component
- Page = `src/pages/<Name>.tsx` exporting `default` component + `meta`; register in `src/app/routes.tsx`.
- `<sc-for>` → `items.map(item => <… key={item.id}>)`; give content items stable `id`s.
- `<sc-if value>` → `{cond && …}`.
- `<dc-import name="Nav" active="home">` → `<Nav />` reading the active route from the router
  (`useLocation`/`NavLink`), not a prop.
- Exactly one `<h1>` per page (the design's hero heading). Section titles are `<h2>`, cards `<h3>`.
- Decorative orbs: `aria-hidden="true"`, `pointer-events: none`, no content.
- Forms in Contact/Join: render from the form schema, add Netlify attributes (see netlify-deploy /
  react-patterns), labels for every input (the design's visual labels become real `<label for>`).

## 5. Verify fidelity
- Compare side by side at 1440px (`cd design && python3 -m http.server 8001` then open
  `http://localhost:8001/pages/Main.dc.html`) vs `npm run dev`. The `$preview` width/height in
  `data-props` tells you the artboard size.
- Check 375px: every grid (`repeat(auto-fit, minmax(…))`) collapses to one column, no horizontal scroll.
- Hand to ux-accessibility-designer for fidelity + a11y review.

New pages with no design file (/faq, /gemach, /bank, /events, /news, /privacy, /terms, 404): compose
from the same components; the intent for each is in `design/notes/Feedback.dc.html` ("Pages to add").
`design/notes/*` are internal notes for the owner — never ship them as pages.
