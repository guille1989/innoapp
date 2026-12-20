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
      // 404 real (Vercel la sirve con estado 404 para rutas sin archivo): sin JS, noindex, enlaces a los dos países
      const logo = readFileSync(join(__dirname, 'public/images/innoapp-logo-header.svg'), 'utf8')
        .replace(/<\?xml[^>]*\?>/, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace('<svg ', '<svg role="img" aria-label="InnoApp" style="height:40px;width:auto;margin-bottom:32px" ')
      writeFileSync(
        join(outDir, '404.html'),
        `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Esta página no existe | InnoApp</title>
    <style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1f293d;color:#fff;font-family:Poppins,ui-sans-serif,system-ui,sans-serif;text-align:center;padding:24px}h1{font-size:28px;font-weight:600;margin:0 0 8px}p{color:#c5cbd8;margin:0 0 24px}.b{display:inline-block;background:#59b2b0;color:#1f293d;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:999px;margin:6px}.b:hover{background:#8cf4ee}.b:focus-visible{outline:3px solid #8cf4ee;outline-offset:3px}</style>
  </head>
  <body>
    <main>
      ${logo}
      <h1>Esta página no existe</h1>
      <p>Elige tu país para ir a InnoApp.</p>
      <a class="b" href="/es">España</a><a class="b" href="/co">Colombia</a>
    </main>
  </body>
</html>
`,
      )
      for (const { content, path, title } of pages) {
        const url = `${siteUrl}${path}`
        const suffix = path.endsWith('/privacidad') ? '/privacidad' : ''
        const description = escapeAttr(content.seo.description)
        const html = base
          .replace('<html lang="es-ES">', `<html lang="${content.htmlLang}">`)
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${description}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${content.ogLocale}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escapeAttr(title)}"`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${description}"`)
          .replace(/(<link rel="alternate" hreflang="es-ES" href=")[^"]*"/, `$1${siteUrl}/es${suffix}"`)
          .replace(/(<link rel="alternate" hreflang="es-CO" href=")[^"]*"/, `$1${siteUrl}/co${suffix}"`)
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
