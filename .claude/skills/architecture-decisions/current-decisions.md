# Current decisions and contracts (Phase 1)

These restate and make concrete `docs/ARCHITECTURE.md`. If they ever disagree, ARCHITECTURE.md wins
and this file must be corrected. The code in `src/app/routes.tsx`, `src/lib/seo.ts` and `src/lib/forms.ts`
is the live contract — when this file and the code differ, read the code and fix this file.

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

## Route registry (src/app/routes.tsx) — as implemented
```ts
// src/lib/seo.ts
export interface PageMeta {   // check the file for the exact fields; intent:
  title: string;          // unique, ≤ 60 chars, used for <title> and og:title
  description: string;    // unique, ~120–160 chars
  path: `/${string}`;     // canonical path, no trailing slash except "/"
  ogImage?: string;       // path under /public
  noindex?: boolean;      // 404 only
}
// src/app/routes.tsx
export interface PageModule { default: ComponentType; meta: PageMeta; }
export const pages: PageModule[];      // each src/pages/*.tsx module: default component + meta
export const notFound: PageModule;     // 404
```
`App.tsx` maps `pages` to `<Route>` elements; `scripts/prerender.mjs` iterates the same array, so
adding a page = one module + one registry entry.

## Prerender output
- `npm run build` = typecheck → client build → SSR build of `src/entry-server.tsx` (to `dist-ssr`) →
  `scripts/prerender.mjs`, which renders every route with `renderToString`, injects `<title>`, meta description, canonical, OG tags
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
export type FormName = 'join-village' | 'service-inquiry' | 'donation-pledge' | 'gemach-application'
                     | 'bank-waitlist' | 'newsletter' | 'event-rsvp';
export type FormPayload = Record<string, string>;
export interface SubmitResult { ok: boolean; error?: string }
export interface FormSubmitter { submit(form: FormName, data: FormPayload): Promise<SubmitResult>; }
export const HONEYPOT_FIELD = 'bot-field';
export const netlifySubmitter: FormSubmitter;            // POST "/" urlencoded incl. form-name
export const submitter: FormSubmitter = netlifySubmitter; // the ONE line Phase 2 changes
export function readForm(el: HTMLFormElement): { data: FormPayload; isBot: boolean };
```
Components submit only through `submitter`. Phase 2 adds `SupabaseSubmitter` and changes that one
line — no page changes. The `FormName` union is the registry of forms; adding a form = ADR + union member.

## Constraints
- Only third-party request: Google Fonts (Inter). No analytics/trackers without an ADR + privacy review.
- No inline `style=""` attributes in rendered HTML (keeps CSP `style-src` free of `'unsafe-inline'`);
  use classes + tokens.
- Supabase: `docs/supabase-plan.md` and `supabase/` drafts only.
