import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base path ensures assets resolve cleanly on both Vercel and GitHub Pages subpaths.
  base: './',
});
