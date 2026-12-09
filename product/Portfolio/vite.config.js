import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  server: {
    port: 3000,
    open: '/html/hero.html',
  },
  build: {
    rollupOptions: {
      input: 'html/hero.html',
    },
  },
})