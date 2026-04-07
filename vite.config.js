import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

// Set BASE to '/' if deploying to a custom domain (e.g. vectaconsultoria.com.br)
// Set BASE to '/REPO_NAME/' if deploying to username.github.io/REPO_NAME
const BASE = '/vecta-site/'

export default defineConfig({
  base: BASE,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
