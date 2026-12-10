import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import packageJson from './package.json';

export default defineConfig({
  // Relative asset paths work on a GitHub Pages project subpath as well as root hosting.
  base: './',
  plugins: [react()],
  // Version für Profil und Update-Suche (src/services/appUpdate.ts).
  define: { __APP_VERSION__: JSON.stringify(packageJson.version) },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    manifest: true,
    sourcemap: false,
  },
});
