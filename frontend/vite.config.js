import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * Vite configuration for MJ Programmers frontend (frontend-only — no backend).
 *
 * - `base: '/'` — Vercel serves the SPA at the root.
 * - `build.target: 'es2020'` — modern browsers only, smaller output.
 * - `chunkSizeWarningLimit` — bumped because Bootstrap CSS + vendor JS
 *   from CDN are intentionally large.
 * - `@` alias — convenient imports from src/.
 */
export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Split vendor libs into their own chunks so the browser can cache
        // them across releases.
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'email-vendor': ['@emailjs/browser'],
          'ui-vendor': ['aos', 'swiper', 'glightbox'],
        },
      },
    },
  },
});
