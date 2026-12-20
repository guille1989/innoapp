import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import co from './src/content/co'
import es from './src/content/es'
import { SITE_URL as DEFAULT_SITE_URL } from './src/content/shared'

// Las etiquetas Open Graph necesitan URLs absolutas. Se usa VITE_SITE_URL si existe;
// si no, el dominio de la landing.
function siteUrlPlugin(siteUrl: string): Plugin {
  return {
    name: 'innoapp-site-url',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replaceAll('%SITE_URL%', siteUrl),
    },
  }
}

const escapeAttr = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

// Los rastreadores y las vistas previas (WhatsApp) no ejecutan JavaScript: se genera un HTML por ruta
// con título, descripción, canonical y Open Graph de cada país.
function routeHtmlPlugin(siteUrl: string): Plugin {
  let outDir = 'dist'
  return {
    name: 'innoapp-route-html',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = readFileSync(join(outDir, 'index.html'), 'utf8')
      const pages = [
        { content: es, path: '/es', title: es.seo.title },
        { content: co, path: '/co', title: co.seo.title },
        { content: es, path: '/es/privacidad', title: `${es.privacy.title} | InnoApp` },
        { content: co, path: '/co/privacidad', title: `${co.privacy.title} | InnoApp` },
      ]
      for (const { content, path, title } of pages) {
        const url = `${siteUrl}${path}`
        const description = escapeAttr(content.seo.description)
        const html = base
          .replace('<html lang="es-ES">', `<html lang="${content.htmlLang}">`)
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${description}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${content.ogLocale}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escapeAttr(title)}"`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${description}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
        const dir = join(outDir, ...path.split('/').filter(Boolean))
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '')

  return {
    plugins: [react(), siteUrlPlugin(siteUrl), routeHtmlPlugin(siteUrl)],
  }
})
