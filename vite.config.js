import { defineConfig } from 'vite';

export default defineConfig({
  base: '/WDD330_CareerConnect/',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
