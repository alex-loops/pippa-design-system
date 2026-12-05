import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// The gallery imports the Design System CSS from the repo root (../css), so Vite may read one level up.
export default defineConfig({
  plugins: [react()],
  server: {fs: {allow: ['..']}},
  // The built gallery is committed to gallery/ and served by the Design System site at /a2ui/gallery/ (relative base).
  base: './',
  build: {outDir: 'gallery', emptyOutDir: true, chunkSizeWarningLimit: 1500},
});
