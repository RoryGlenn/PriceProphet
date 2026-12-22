import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json';

export default defineConfig({
  plugins: [react()],
  base: new URL(pkg.homepage).pathname + '/',
  server: { port: 3000 },
  build: { outDir: 'build' },
});
