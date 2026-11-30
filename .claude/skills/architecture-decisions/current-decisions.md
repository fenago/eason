# Current decisions and contracts (Phase 1)

These restate and make concrete `docs/ARCHITECTURE.md`. If they ever disagree, ARCHITECTURE.md wins
and this file must be corrected.

## Stack
TypeScript strict · React 19 · React Router 7 in declarative/library mode (`BrowserRouter` on the
client, `StaticRouter` in `src/entry-server.tsx`) · Vite · plain CSS with tokens · Vitest + Testing
Library · Playwright smoke on `dist/` · Netlify static hosting, manual deploys from GitHub.

## Routes
`/ /vision /about /leadership /approach /companies /services /join /contact /donate /faq /gemach /bank /events /news /privacy /terms` + 404.
Design sources exist for: Main(/), Vision, About, Leadership, Approach, Companies, Services, Join,
Contact, Donate, plus shared Nav and Footer (`design/pages`, `design/components`). New pages
(/faq, /gemach, /bank, /events, /news, /privacy, /terms, 404) reuse the same components and tokens;
their purpose is described in `design/notes/Feedback.dc.html` ("Pages to add") and `Roadmap.dc.html`.

## Route registry (src/app/routes.tsx)
```ts
export interface PageMeta {
  title: string;          // unique, ≤ 60 chars, used for <title> and og:title
  description: string;    // unique, ~120–160 chars
  path: `/${string}`;     // canonical path, no trailing slash except "/"
  ogImage?: string;       // path under /public
  noindex?: boolean;      // 404 only
}
export interface RouteDef { path: string; meta: PageMeta; Component: React.ComponentType; }
export const routes: readonly RouteDef[];
```
`App.tsx` maps `routes` to `<Route>` elements; `scripts/prerender.mjs` iterates the same array, so
adding a page = one registry entry.

## Prerender output
- `scripts/prerender.mjs` builds the SSR bundle (`entry-server.tsx` exports `render(url): { html, meta }`),
  renders every route with `renderToString`, injects `<title>`, meta description, canonical, OG tags
  and JSON-LD into the head from `meta` (do not rely on React hoisting for prerender), writes
  `dist/<path>/index.html` (or `dist/<path>.html` — pick one in an ADR after testing Netlify's
  trailing-slash behaviour on a deploy preview; canonical URLs must match what Netlify serves),
  writes `dist/404.html`, and generates `dist/sitemap.xml` (excluding `noindex` routes).
- Client uses `hydrateRoot`. Rendered markup must be deterministic (no dates/random/`window` in render).

## Content model
- `src/content/*.ts` export typed constants (types in `src/content/types.ts`); pages import them.
- Copy changes never touch components. Unverified facts carry `// TODO(verify): <what, who confirms>` and
  a `verified: false` flag where the UI must hide/neutralise them.

## Forms — the Phase 2 seam
```ts
// src/lib/forms.ts
export type FormName = 'contact' | 'join' | 'gemach-application' | 'bank-waitlist' | 'newsletter' | 'donation-pledge' | 'event-rsvp';
export interface SubmitResult { ok: boolean; error?: string }
export interface FormSubmitter {
  submit(form: FormName, fields: Record<string, string>): Promise<SubmitResult>;
}
export const netlifySubmitter: FormSubmitter;   // POST "/" urlencoded incl. form-name
export function getSubmitter(): FormSubmitter;  // Phase 1 returns netlifySubmitter
```
Pages/components call `getSubmitter()` only. Phase 2 adds `SupabaseSubmitter` and changes
`getSubmitter()` — no page changes. (Exact form list is confirmed when each form is built; the union
type is the registry.)

## Constraints
- Only third-party request: Google Fonts (Inter). No analytics/trackers without an ADR + privacy review.
- No inline `style=""` attributes in rendered HTML (keeps CSP `style-src` free of `'unsafe-inline'`);
  use classes + tokens.
- Supabase: `docs/supabase-plan.md` and `supabase/` drafts only.
