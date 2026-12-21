import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import contributions from './api/contributions.js'

// Paylaşım görseli (og:image) tam adres ister. Vercel, build sırasında sitenin
// asıl domain'ini bu değişkenle verir; domain bağlanınca kendiliğinden güncellenir.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = domain ? `https://${domain}` : ''

// Vercel api/ klasörünü kendisi çalıştırır; yerelde aynı işi bu eklenti görür.
const serveApi = (server) => {
  server.middlewares.use('/api/contributions', contributions)
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
    { name: 'local-api', configureServer: serveApi, configurePreviewServer: serveApi },
  ],
})
