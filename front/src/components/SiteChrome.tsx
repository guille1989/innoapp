import { useEffect, useRef, useState } from 'react'

import { APP_URL } from '../content/shared'
import type { Content } from '../content/types'
import { contactUrl } from '../lib/whatsapp'
import CountrySwitch from './CountrySwitch'
import Link from './Link'

export const primaryButton =
  'bg-brand-secondary hover:bg-brand-primary text-brand-dark font-semibold transition-colors duration-200'

// En la página de privacidad los enlaces a secciones apuntan a la portada del país
const sectionHref = (c: Content, page: 'landing' | 'privacy', hash: string) =>
  page === 'landing' ? hash : `/${c.country}${hash}`

export function Nav({ c, page }: { c: Content; page: 'landing' | 'privacy' }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const contact = contactUrl(c)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const close = () => setMenuOpen(false)

  // Menú móvil: el foco entra al panel al abrir; Escape lo cierra y devuelve el foco al botón
  useEffect(() => {
    if (!menuOpen) return
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        menuOpen ? 'bg-ground border-b border-white/[0.06]' : scrolled ? 'bg-ground/85 backdrop-blur-xl border-b border-white/[0.06]' : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 max-[359px]:px-4 h-16 flex items-center justify-between gap-4 max-[359px]:gap-2">
        <Link href={`/${c.country}`} className="flex items-center gap-2.5 shrink-0" aria-label="InnoApp, ir al inicio" onClick={close}>
          <img src="/images/innoapp-logo-header.svg" alt="InnoApp" className="h-8 max-[359px]:h-7 w-auto"/>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {c.nav.links.map(item => (
            <a key={item.label} href={sectionHref(c, page, item.href)} className="text-[14px] font-medium text-muted hover:text-white transition-colors duration-200">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <CountrySwitch country={c.country} page={page}/>
          <a href={APP_URL} className="text-[14px] font-medium text-muted hover:text-white transition-colors px-2 py-1.5">
            {c.nav.enter}
          </a>
          <a href={contact} target="_blank" rel="noreferrer" className={`text-[14px] px-4 py-2 rounded-full ${primaryButton}`}>
            {c.nav.cta}
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-3 max-[359px]:gap-1.5">
          <CountrySwitch country={c.country} page={page}/>
          <button
            ref={buttonRef}
            type="button"
            className="text-muted hover:text-white p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-0.5 bg-current rounded transition-all ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}/>
              <span className={`h-0.5 bg-current rounded transition-all ${menuOpen ? 'opacity-0' : ''}`}/>
              <span className={`h-0.5 bg-current rounded transition-all ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}/>
            </div>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" ref={panelRef} className="lg:hidden px-6 pb-6 pt-4 flex flex-col gap-4">
          {c.nav.links.map(item => (
            <a key={item.label} href={sectionHref(c, page, item.href)} className="text-white font-medium text-[16px]" onClick={close}>{item.label}</a>
          ))}
          <a href={APP_URL} className="text-muted font-medium text-[15px]" onClick={close}>{c.nav.enter}</a>
          <a href={contact} target="_blank" rel="noreferrer" className={`mt-2 py-3 rounded-xl text-center ${primaryButton}`} onClick={close}>
            {c.nav.cta}
          </a>
        </div>
      )}
    </header>
  )
}

export function Footer({ c, page }: { c: Content; page: 'landing' | 'privacy' }) {
  const privacyHref = `/${c.country}/privacidad`
  const columns = [
    ...c.footer.columns,
    { title: 'Legal', links: [{ label: 'Privacidad', href: privacyHref }] },
  ]

  return (
    <footer className="bg-ground border-t border-white/[0.06] px-6 pt-16 pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href={`/${c.country}`} className="inline-flex mb-4" aria-label="InnoApp, volver al inicio">
              <img src="/images/innoapp-logo-header.svg" alt="InnoApp" className="h-7 w-auto"/>
            </Link>
            <p className="text-[13px] text-muted leading-relaxed mb-3">{c.footer.blurb}</p>
            <p className="text-[13px] font-semibold text-brand-light">{c.footer.slogan}</p>
          </div>

          {columns.map(col => (
            <div key={col.title}>
              <div className="font-mono-data text-[11px] text-muted uppercase tracking-widest mb-4">{col.title}</div>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link href={link.href} className="text-[13px] text-muted hover:text-white transition-colors">{link.label}</Link>
                    ) : (
                      <a href={sectionHref(c, page, link.href)} className="text-[13px] text-muted hover:text-white transition-colors">{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-6">
          <p className="font-mono-data text-[12px] text-muted">
            © {new Date().getFullYear()} InnoApp. {c.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
