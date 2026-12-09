import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built site work from any sub-path, which is what
// GitHub Pages project sites (https://<user>.github.io/<repo>/) need.
export default defineConfig({
  base: './',
  plugins: [react()],
});
