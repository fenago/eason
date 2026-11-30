---
name: typescript-standards
description: Strict TypeScript standards for the Liberté Globale site — tsconfig settings, ESLint setup, typing the content model, page meta and route registry, form field schemas and the FormSubmitter interface, and rules for any/unknown/assertions. Use when creating or changing tsconfig, lint config, types, or fixing type errors.
---

# TypeScript standards

## tsconfig (app + node split)
- `tsconfig.json` with project references to `tsconfig.app.json` (src, DOM libs, `jsx: react-jsx`)
  and `tsconfig.node.json` (vite config, scripts).
- Required compiler options: `strict: true`, `noUncheckedIndexedAccess: true`,
  `exactOptionalPropertyTypes: true`, `noImplicitOverride: true`, `noFallthroughCasesInSwitch: true`,
  `noUnusedLocals: true`, `noUnusedParameters: true`, `verbatimModuleSyntax: true`,
  `isolatedModules: true`, `moduleResolution: "bundler"`, `module: "ESNext"`, `target: "ES2022"`,
  `skipLibCheck: true`, `types: ["vite/client"]` (app) / `["node"]` (node).
- `npm run typecheck` = `tsc -b --noEmit` (or `tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit`).

## ESLint (flat config)
`eslint.config.js` with `typescript-eslint` (recommendedTypeChecked), `eslint-plugin-react-hooks`,
`eslint-plugin-jsx-a11y` (recommended). Rules to enforce:
`@typescript-eslint/no-explicit-any: error`, `@typescript-eslint/consistent-type-imports: error`,
`@typescript-eslint/no-floating-promises: error`, `react-hooks/exhaustive-deps: error`.
`npm run lint` = `eslint .`

## Typing rules
- No `any`. Use `unknown` + narrowing. `as` assertions only at trust boundaries with a comment.
- Prefer `type` unions and `as const` data over enums.
- Content is data: `export const services = [...] as const satisfies readonly Service[];`
  (`satisfies` keeps literal types and checks shape).
- Paths are typed: `` type Path = `/${string}` ``; the route registry is the only list of routes.
- Discriminated unions for UI states: `{ status: 'idle' } | { status: 'submitting' } | { status: 'success' } | { status: 'error'; message: string }`.
- Form fields: define one schema object per form (field name, label, type, required, autocomplete,
  maxLength) and derive both the rendered inputs and the submitted payload type from it, so the
  prerendered `<form>` and the AJAX body can't drift. See [patterns.md](patterns.md).
- Unverified content: model it explicitly, e.g. `verified: boolean` or `Unverified<T>`, never a magic string.
- No runtime validation library unless an ADR adds one; hand-written guards are fine for 6–7 forms.
- No `process.env`/`import.meta.env` secrets. Phase 1 needs no env vars; any `VITE_*` var is public.

## Done
`npm run typecheck` and `npm run lint` clean; new types exported from one place; no new `any`,
`@ts-ignore` (use `@ts-expect-error` with a reason if unavoidable).
