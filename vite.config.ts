import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Fixed at build time so server-rendered and hydrated HTML always agree.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: { sourcemap: false },
  test: {
    // vitest doesn't apply define to globals in all modes; keep explicit.
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
