// @ts-check
/**
 * ESLint flat config — typescript-eslint (type-aware), react-hooks, jsx-a11y.
 *
 * TypeScript 7 note: the project compiles with `typescript@7` (native `tsc`), which no longer ships the
 * JavaScript compiler API that typescript-eslint's parser and type-aware rules `require('typescript')` for.
 * We install the official side-by-side TS 6 API package (`@typescript/typescript6`) and redirect the bare
 * `typescript` specifier to it for this ESLint process only. `npm run typecheck` (tsc 7) stays the source of
 * truth for type errors; lint only uses TS 6 to power rules such as no-floating-promises.
 * Remove the hook (and the `typescript` entry in package.json "overrides") once typescript-eslint supports TS 7.
 */
import { createRequire, registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';

// `@typescript/typescript6` depends on `@typescript/old` (= npm:typescript@^6); resolve from there so this
// works whether npm hoists it or nests it.
const ts6Parent = pathToFileURL(createRequire(import.meta.url).resolve('@typescript/typescript6/package.json')).href;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'typescript' || specifier.startsWith('typescript/')) {
      return nextResolve(`@typescript/old${specifier.slice('typescript'.length)}`, { ...context, parentURL: ts6Parent });
    }
    return nextResolve(specifier, context);
  },
});

// Dynamic imports so the hook above is active before typescript-eslint loads `typescript`.
const { defineConfig } = await import('eslint/config');
const { default: js } = await import('@eslint/js');
const { default: tseslint } = await import('typescript-eslint');
const { default: reactHooks } = await import('eslint-plugin-react-hooks');
const { default: jsxA11y } = await import('eslint-plugin-jsx-a11y');
const { default: globals } = await import('globals');

export default defineConfig(
  { ignores: ['.claude/', 'dist/', 'dist-ssr/', 'coverage/', 'design/', 'public/', 'supabase/', 'playwright-report/', 'test-results/'] },

  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // React + accessibility rules for component code.
  {
    files: ['src/**/*.{ts,tsx}', 'tests/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat['recommended-latest']],
    rules: { 'react-hooks/exhaustive-deps': 'error' },
  },
  {
    files: ['src/**/*.tsx', 'tests/**/*.tsx'],
    extends: [jsxA11y.flatConfigs.recommended],
    rules: {
      // `role="list"` on <ul>/<ol> is deliberate: Safari/VoiceOver drops list semantics when CSS sets
      // `list-style: none`, so the explicit role restores them. Every other redundant role stays an error.
      'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'], ol: ['list'] }],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
  },

  // Project-wide TypeScript rules (typescript-standards skill).
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },

  // Tests: Vitest globals.
  {
    files: ['tests/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.vitest } },
  },

  // Plain JS (this file, build scripts) is not in any tsconfig: lint without type information.
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
  },
  // Playwright scripts: callbacks passed to page.evaluate()/waitForFunction() run in the browser.
  {
    files: ['scripts/smoke.mjs', 'scripts/og-images.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
);
