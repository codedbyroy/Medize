import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// React + Vite frontend dev server. Browser code only ever calls relative
// `/api/...` URLs; the dev server proxies them to the local Cloudflare Worker
// (wrangler dev) so nothing in the browser needs to know about localhost.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
