import { defineConfig } from 'vite';

export default defineConfig({
  base: '/WDD330_CareerConnect/',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: './index.html',
        jobs: './jobs.html',
        favorites: './favorites.html',
        about: './about.html',
        contact: './contact.html',
        company: './company.html'
      }
    }
  }
});
