import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://<user>.github.io/portfoliov2/ on GitHub Pages.
export default defineConfig({
  base: '/portfoliov2/',
  plugins: [react(), tailwindcss()],
})
