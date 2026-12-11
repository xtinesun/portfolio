import { defineConfig } from 'vite';

// Portfolio 2.0
// - `base: './'` keeps every URL relative, so the build works from any folder on GitHub Pages.
// - Vite's own bundles go to `_app/` so they never collide with the site's `assets/` folder
//   (public/assets is a link to the main site's assets).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: '_app',
    emptyOutDir: true,
  },
});
