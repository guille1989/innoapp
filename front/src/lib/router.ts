import { useSyncExternalStore } from 'react'

import type { Country } from '../content/types'

const NAV_EVENT = 'innoapp:navigate'

export type Route =
  | { kind: 'landing'; country: Country }
  | { kind: 'privacy'; country: Country }
  | { kind: 'redirect'; to: string }

const subscribe = (callback: () => void) => {
  window.addEventListener('popstate', callback)
  window.addEventListener(NAV_EVENT, callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener(NAV_EVENT, callback)
  }
}

export const usePath = () => useSyncExternalStore(subscribe, () => window.location.pathname)

// País por zona horaria: Europe/*, Canarias y Ceuta/Melilla → España; cualquier otra → Colombia
const SPAIN_ZONES = ['Atlantic/Canary', 'Africa/Ceuta']
export const detectCountry = (): Country => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return zone.startsWith('Europe/') || SPAIN_ZONES.includes(zone) ? 'es' : 'co'
  } catch {
    return 'co'
  }
}

export const resolveRoute = (pathname: string): Route => {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [, country, page, ...rest] = path.split('/')
  if (path === '/') return { kind: 'redirect', to: `/${detectCountry()}` }
  if ((country === 'es' || country === 'co') && rest.length === 0) {
    if (!page) return { kind: 'landing', country }
    if (page === 'privacidad') return { kind: 'privacy', country }
  }
  return { kind: 'redirect', to: '/' }
}

export const navigate = (to: string, { replace = false } = {}) => {
  if (replace) window.history.replaceState(null, '', to)
  else window.history.pushState(null, '', to)
  window.dispatchEvent(new Event(NAV_EVENT))
}
