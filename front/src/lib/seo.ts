import { useEffect } from 'react'

import { SITE_URL } from '../content/shared'
import type { Content } from '../content/types'

const setMeta = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

// La página es una SPA: al cambiar de ruta se actualizan título, descripción, canonical y Open Graph.
// El HTML inicial de cada ruta ya sale con estos valores (ver vite.config.ts).
export function useSeo(c: Content, path: string, title = c.seo.title) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`
    document.documentElement.lang = c.htmlLang
    document.title = title
    setMeta('meta[name="description"]', 'content', c.seo.description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', c.seo.description)
    setMeta('meta[property="og:locale"]', 'content', c.ogLocale)
    const suffix = path.endsWith('/privacidad') ? '/privacidad' : ''
    setMeta('link[rel="alternate"][hreflang="es-ES"]', 'href', `${SITE_URL}/es${suffix}`)
    setMeta('link[rel="alternate"][hreflang="es-CO"]', 'href', `${SITE_URL}/co${suffix}`)
  }, [c, path, title])
}
