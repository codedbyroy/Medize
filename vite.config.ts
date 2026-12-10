import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Local Vite + Wrangler development:
//   npm run dev:api   # Worker + local D1 on http://127.0.0.1:8787
//   npm run dev       # this dev server on http://localhost:5173
//
// Browser code only ever calls relative `/api/...` URLs. The dev server forwards
// them to the Worker, so nothing in the browser needs to know about localhost.
const API_PROXY = {
  '/api': {
    target: 'http://127.0.0.1:8787',
    changeOrigin: true,
  },
};

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    // Allow the sandbox preview origin (https://<port>-<sandbox>.e2b.app) to reach the dev server.
    allowedHosts: ['.e2b.app', 'localhost', '127.0.0.1'],
    proxy: API_PROXY,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
    allowedHosts: ['.e2b.app', 'localhost', '127.0.0.1'],
    proxy: API_PROXY,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
