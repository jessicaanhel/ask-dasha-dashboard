import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The year of the build, for the copyright line. Set once per build, so the prerendered HTML
  // and the browser bundle always agree (a visitor's clock could be a different year).
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  server: {
    port: 3002,
    strictPort: true,
    // Same as production, where Caddy sends /api to the Flask backend
    proxy: {
      '/api': 'http://127.0.0.1:5001',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});
