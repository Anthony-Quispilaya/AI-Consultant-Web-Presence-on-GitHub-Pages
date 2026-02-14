import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: (() => {
    const explicit = process.env.BASE_PATH || process.env.VITE_BASE
    if (explicit) {
      const cleaned = String(explicit).replace(/^\/+/, '').replace(/\/+$/, '')
      return `/${cleaned}/`
    }

    // On GitHub Actions, default to /<repo-name>/ for GitHub Pages.
    if (process.env.GITHUB_ACTIONS && process.env.GITHUB_REPOSITORY) {
      const repo = process.env.GITHUB_REPOSITORY.split('/')[1]
      if (repo) return `/${repo}/`
    }

    return '/'
  })(),
})
