---
name: react-patterns
description: React 19 + React Router 7 (declarative/library mode) patterns for the prerendered Liberté Globale site — SSR entry and hydration-safe components, route registry, head/meta injection, accessible forms wired to the FormSubmitter seam (`submitter` in src/lib/forms.ts), Netlify-detectable form markup, and component/testing conventions. Use when writing components, pages, entries, the prerender script or form UI.
---

# React patterns for this repo

## Entries
```tsx
// src/entry-server.tsx
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './app/App';
import { pages } from './app/routes';
export function render(url: string) {
  const html = renderToString(<StaticRouter location={url}><App /></StaticRouter>);
  const page = pages.find(p => p.meta.path === url);
  return { html, meta: page?.meta };    // prerender.mjs writes <head> from meta
}

// src/entry-client.tsx
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
hydrateRoot(document.getElementById('root')!, <BrowserRouter><App /></BrowserRouter>);
```
React Router 7 library mode imports from `react-router` (`react-router-dom` is only a re-export).
(The real entries live in `src/entry-*.tsx` — read them first; this is the pattern.)
Use `<Routes>/<Route>` generated from `pages` in `src/app/routes.tsx`, `<Link>`/`<NavLink>`, `useLocation`. No data
routers/loaders/framework mode unless an ADR says so.

## Hydration safety (prerender must equal first client render)
- No `Date.now()`, `new Date()` formatting, `Math.random()`, `window`, `document`, `localStorage`,
  `matchMedia` during render. Put browser-only logic in `useEffect`.
- Ids: `useId()` for label/input pairing and `aria-describedby`.
- Content that varies by time (e.g. "upcoming events") is resolved at build time in content data.
- Scroll restoration / focus-on-route-change in an effect in `Layout` (move focus to `<h1>` or main with `tabIndex={-1}`).
- Fix every "hydration mismatch" warning; never silence with `suppressHydrationWarning` except on
  genuinely dynamic text.

## Head / meta
The prerender script writes `<title>`, description, canonical, OG/Twitter and JSON-LD from the route
`meta` (via `src/lib/seo.ts`). On client navigation, `src/app/Seo.tsx` (or React 19
`<title>`/`<meta>` elements) updates the head. Keep both driven by the same `meta` object.

## Components
- Function components, named exports, props typed with `interface`; no default-export components
  except pages (pages: `export default` + `export const meta`).
- Composition over configuration: `GlassCard`, `Section`, `Button`, `Eyebrow`, `BlurOrbs`, `Nav`,
  `Footer`, `forms/Field`, `forms/Form`.
- Classes only (tokens in `src/styles`), no inline `style`, no CSS-in-JS.
- Lists from content modules with stable `key`s.
- Images: `<img>` with `alt`, `width`/`height`, `loading="lazy"` below the fold, `decoding="async"`.
- External links: `target="_blank"` only when needed, always with `rel="noopener noreferrer"`.

## Forms (Netlify detection + FormSubmitter)
```tsx
<form name="service-inquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field"
      onSubmit={handleSubmit}>
  <input type="hidden" name="form-name" value="service-inquiry" />
  <p className="visually-hidden" aria-hidden="true">
    <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
  </p>
  {contactFields.map(f => <Field key={f.name} def={f} />)}
  <button type="submit">Send</button>
  <p role="status" aria-live="polite">{statusMessage}</p>
</form>
```
- The form must render in SSR output (not behind an effect) so it is in the static HTML.
- `handleSubmit`: `preventDefault`, `const { data, isBot } = readForm(e.currentTarget)`; if `isBot`,
  show success and stop; else `await submitter.submit(name, data)`; show success/error; on error keep
  the user's input. (`encodeForm` adds `form-name`.)
- Progressive enhancement: without JS the native POST still works. With no `action`, Netlify shows its
  default success page; to use a custom one, set `action` to an existing route path (e.g. a thank-you
  route added via ADR) — verify on a deploy preview.
- Required fields: `required` + visible "(required)" text; errors linked with `aria-describedby`.
- Never log form values to the console.

## Tests
Vitest + Testing Library next to components (`Button.test.tsx`): render, roles/labels present, one h1 per
page component, form submit calls a mocked `FormSubmitter`. Use `renderToString` in a test to assert a
page renders on the server without touching `window`.
