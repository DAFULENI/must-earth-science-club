import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/must-earth-science-club/' : '/',
  plugins: [react(), tailwindcss()],
})
