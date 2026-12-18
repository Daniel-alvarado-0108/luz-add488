import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { config } from './src/content/config.ts'

// Rellena título, descripción y URL absoluta de og:image desde src/content/config.ts
function metaFromConfig(): Plugin {
  return {
    name: 'meta-from-config',
    transformIndexHtml(html) {
      const site = config.siteUrl.replace(/\/$/, '')
      return html
        .replaceAll('%TITLE%', config.meta.title)
        .replaceAll('%DESCRIPTION%', config.meta.description)
        .replaceAll('%SITE_URL%', site)
    },
  }
}

export default defineConfig({
  plugins: [react(), metaFromConfig()],
  server: { host: true },
})
