import { useEffect, type ReactNode } from 'react'

import { Footer, Nav, primaryButton } from './components/SiteChrome'
import InnoAppDemo from './components/InnoAppDemo'
import { contents } from './content'
import type { Content } from './content/types'
import Privacy from './pages/Privacy'
import { navigate, resolveRoute, usePath } from './lib/router'
import { useSeo } from './lib/seo'
import { contactUrl, planUrl, sourceUrl } from './lib/whatsapp'

const arrow = (
  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`font-mono-data text-[12px] text-brand-primary uppercase tracking-[0.15em] mb-4 ${className}`}>{children}</div>
  )
}

// ── Hero ───────────────────────────────────────────────────────────────────
function Hero({ c }: { c: Content }) {
  return (
    <section id="inicio" className="relative pt-32 pb-24 px-6 overflow-hidden hero-gradient">
      <div className="noise-overlay absolute inset-0"/>

      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '80px 80px' }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="animate-fade-up inline-flex max-w-full items-center gap-2 border border-brand-primary/30 bg-brand-primary/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#30d158]" style={{ animation: 'pulse-dot 1.5s ease infinite' }}/>
          <span className="font-mono-data text-[11px] sm:text-[12px] text-brand-primary font-medium tracking-wide uppercase">
            {c.hero.badge}
          </span>
        </div>

        <h1 className="animate-fade-up animate-fade-up-delay-1 font-700 text-[clamp(32px,6vw,64px)] leading-[1.1] tracking-[-0.03em] text-white mb-8">
          {c.hero.titleA}{' '}<br/>
          <span className="shimmer-text">{c.hero.titleB}</span>
        </h1>

        <p className="animate-fade-up animate-fade-up-delay-2 text-[clamp(16px,2vw,19px)] text-muted leading-relaxed max-w-2xl mx-auto mb-12 font-light">
          {c.hero.sub}
        </p>

        <div className="animate-fade-up animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={contactUrl(c)} target="_blank" rel="noreferrer" className={`group flex items-center gap-2 text-[15px] px-8 py-4 rounded-full hover:scale-105 ${primaryButton}`}>
            {c.hero.cta}
            {arrow}
          </a>
          <a href="#demo" className="flex items-center gap-2 text-white/80 hover:text-white font-medium text-[15px] px-6 py-4 rounded-full border border-white/[0.12] hover:border-white/25 transition-all duration-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" fillOpacity="0"/>
              <path d="M6.5 5.5l4 2.5-4 2.5V5.5z"/>
            </svg>
            {c.hero.demo}
          </a>
        </div>

        <p className="animate-fade-up animate-fade-up-delay-4 mt-6 text-[13px] text-muted">{c.hero.note}</p>
      </div>

      <div className="animate-fade-up animate-fade-up-delay-4 relative max-w-5xl mx-auto mt-20 scroll-mt-24" id="demo">
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-20 bg-brand-secondary/25 blur-3xl"/>
        {/* key: al cambiar de país la demo arranca de cero */}
        <InnoAppDemo key={c.country} demo={c.demo}/>
      </div>
      <p className="relative mt-6 text-center text-[13px] text-muted">{c.hero.demoNote}</p>
    </section>
  )
}

// Encabezado centrado que comparten las secciones
function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-700 text-[clamp(28px,4.4vw,46px)] leading-tight tracking-tight text-white">{title}</h2>
      {sub && <p className="mt-5 text-[16px] text-muted leading-relaxed max-w-xl mx-auto">{sub}</p>}
    </div>
  )
}

// ── Problema ───────────────────────────────────────────────────────────────
function Problem({ c }: { c: Content }) {
  return (
    <section id="problema" className="scroll-mt-16 py-20 px-6 bg-ground-2 border-y border-white/[0.06]">
      <div className="max-w-3xl mx-auto text-center">
        <Eyebrow>{c.problem.eyebrow}</Eyebrow>
        <h2 className="font-700 text-[clamp(26px,3.8vw,40px)] leading-tight tracking-tight text-white mb-5">{c.problem.title}</h2>
        <p className="text-[clamp(17px,2.2vw,21px)] text-muted leading-relaxed font-light">{c.problem.body}</p>
      </div>
    </section>
  )
}

// ── Pilares ────────────────────────────────────────────────────────────────
const pillarIcons = [
  <svg key="capture" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="8" height="8" rx="2" fill="#8cf4ee" fillOpacity="0.2" stroke="#8cf4ee" strokeWidth="1.2"/>
    <rect x="12" y="2" width="8" height="8" rx="2" fill="#8cf4ee" fillOpacity="0.1" stroke="#8cf4ee" strokeWidth="1.2"/>
    <rect x="2" y="12" width="8" height="8" rx="2" fill="#8cf4ee" fillOpacity="0.1" stroke="#8cf4ee" strokeWidth="1.2"/>
    <rect x="12" y="12" width="8" height="8" rx="2" fill="#8cf4ee" fillOpacity="0.05" stroke="#8cf4ee" strokeWidth="1.2"/>
  </svg>,
  <svg key="branches" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
    <path d="M11 3v2M11 17v2M3 11h2M17 11h2" stroke="#c5efec" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="11" cy="11" r="4" stroke="#c5efec" strokeWidth="1.2"/>
    <circle cx="11" cy="11" r="1.5" fill="#c5efec"/>
  </svg>,
  <svg key="panel" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
    <path d="M3 15 L7 9 L11 12 L15 5 L19 8" stroke="#59b2b0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="19" cy="8" r="2" fill="#59b2b0"/>
  </svg>,
]

function Pillars({ c }: { c: Content }) {
  return (
    <section id="plataforma" className="scroll-mt-16 py-28 px-6 section-gradient-left">
      <div className="max-w-5xl mx-auto">
        <SectionHeader {...c.pillarsIntro}/>

        <div className="grid md:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden">
          {c.pillars.map((p, i) => (
            <div key={p.title} className="data-card p-7 flex flex-col gap-4 group">
              <div className="self-start p-2 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.07] transition-colors">{pillarIcons[i]}</div>
              <h3 className="font-600 text-[19px] text-white leading-snug">{p.title}</h3>
              <p className="text-[14px] text-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── How it works ───────────────────────────────────────────────────────────
function HowItWorks({ c }: { c: Content }) {
  return (
    <section id="como-funciona" className="scroll-mt-16 py-28 px-6 bg-ground-2 section-gradient-right">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Eyebrow>{c.how.eyebrow}</Eyebrow>
          <h2 className="font-700 text-[clamp(28px,4.4vw,46px)] leading-tight tracking-tight text-white">{c.how.title}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"/>

          {c.how.steps.map((s, i) => (
            <div key={s.title} className="text-center flex flex-col items-center gap-5">
              <div className="w-20 h-20 rounded-full glow-border flex items-center justify-center bg-ground-2">
                <span className="font-mono-data font-600 text-[22px] text-brand-primary">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-600 text-[19px] text-white">{s.title}</h3>
              <p className="text-[14px] text-muted leading-relaxed max-w-xs">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Fuentes ────────────────────────────────────────────────────────────────
function Sources({ c }: { c: Content }) {
  const { sources } = c
  return (
    <section id="fuentes" className="scroll-mt-16 py-28 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <SectionHeader eyebrow={sources.eyebrow} title={sources.title}/>
        <div className="grid md:grid-cols-3 gap-4">
          {sources.items.map(item => (
            <div key={item.title} className="data-card rounded-2xl p-6">
              <h3 className="font-600 text-[17px] text-white mb-2">{item.title}</h3>
              <p className="text-[14px] text-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <a href={sourceUrl(c)} target="_blank" rel="noreferrer" className="inline-block mt-8 py-1 text-[15px] font-medium text-brand-primary underline underline-offset-4 hover:text-white transition-colors">
          {sources.other}
        </a>
      </div>
    </section>
  )
}

// ── Innova (ejemplo ilustrativo) ───────────────────────────────────────────
function Innova({ c }: { c: Content }) {
  const { innova } = c
  return (
    <section id="innova" className="scroll-mt-16 py-28 px-6 bg-ground-2 section-gradient-left">
      <div className="max-w-2xl mx-auto">
        <SectionHeader eyebrow={innova.eyebrow} title={innova.title} sub={innova.sub}/>
        <figure className="data-card rounded-2xl p-5 sm:p-7 flex flex-col gap-4">
          <span className="self-start rounded-full border border-dashed border-brand-light/40 px-2.5 py-0.5 font-mono-data text-[10px] uppercase tracking-wider text-brand-light">
            {innova.badge}
          </span>
          <p className="self-end max-w-[90%] rounded-2xl rounded-br-md border border-brand-primary/20 bg-brand-primary/[0.14] px-4 py-2.5 text-[15px] text-white">
            {innova.question}
          </p>
          <p className="self-start max-w-[90%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.05] px-4 py-3 text-[15px] leading-relaxed text-white/85">
            {innova.answer}
          </p>
          <figcaption className="text-[13px] text-muted">{innova.footnote}</figcaption>
        </figure>
      </div>
    </section>
  )
}

// ── Casos de uso (ejemplos ilustrativos, no clientes) ──────────────────────
function UseCases({ c }: { c: Content }) {
  const { useCases } = c
  return (
    <section id="casos-de-uso" className="scroll-mt-16 py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Eyebrow>{useCases.eyebrow}</Eyebrow>
          <h2 className="font-700 text-[clamp(28px,4.4vw,46px)] leading-tight tracking-tight text-white">{useCases.title}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {useCases.items.map(item => (
            <article key={item.title} className="data-card rounded-2xl p-7 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-600 text-[18px] text-white leading-snug">{item.title}</h3>
                <span className="shrink-0 rounded-full border border-dashed border-brand-light/40 px-2.5 py-0.5 font-mono-data text-[10px] uppercase tracking-wider text-brand-light">
                  {useCases.badge}
                </span>
              </div>
              {([
                [useCases.labels.scattered, item.scattered],
                [useCases.labels.together, item.together],
                [useCases.labels.decision, item.decision],
              ] as const).map(([label, text]) => (
                <div key={label}>
                  <div className="font-mono-data text-[11px] text-brand-primary uppercase tracking-wider mb-1.5">{label}</div>
                  <p className="text-[14px] text-muted leading-relaxed">{text}</p>
                </div>
              ))}
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-[13px] text-muted">{useCases.footnote}</p>
      </div>
    </section>
  )
}

// ── Confianza ──────────────────────────────────────────────────────────────
function Trust({ c }: { c: Content }) {
  return (
    <section id="confianza" className="scroll-mt-16 py-20 px-6 bg-ground-2 border-y border-white/[0.06]">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <div className="mb-5 p-3 rounded-xl bg-white/[0.04]">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <rect x="3" y="6" width="16" height="11" rx="2" stroke="#8cf4ee" strokeWidth="1.2"/>
            <path d="M7 6V5a4 4 0 0 1 8 0v1" stroke="#8cf4ee" strokeWidth="1.2" strokeLinecap="round"/>
            <circle cx="11" cy="11.5" r="1.5" fill="#8cf4ee"/>
          </svg>
        </div>
        <Eyebrow>{c.trust.eyebrow}</Eyebrow>
        <h2 className="font-700 text-[clamp(26px,3.8vw,40px)] leading-tight tracking-tight text-white mb-5">{c.trust.title}</h2>
        <p className="text-[17px] text-muted leading-relaxed">{c.trust.body}</p>
      </div>
    </section>
  )
}

// ── Planes (sin precios) ───────────────────────────────────────────────────
function Plans({ c }: { c: Content }) {
  return (
    <section id="planes" className="scroll-mt-16 py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <Eyebrow>{c.plans.eyebrow}</Eyebrow>
          <h2 className="font-700 text-[clamp(28px,4.4vw,46px)] leading-tight tracking-tight text-white mb-5">{c.plans.title}</h2>
          <p className="text-[16px] text-muted max-w-xl mx-auto">{c.plans.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {c.plans.items.map(p => (
            <div
              key={p.name}
              className={`rounded-2xl p-7 flex flex-col gap-6 ${
                p.highlight ? 'bg-brand-dark2/60 border border-brand-primary/50 shadow-[0_0_0_3px_rgba(140,244,238,0.06),0_24px_60px_-30px_rgba(140,244,238,0.45)]' : 'data-card'
              }`}
            >
              <div>
                <h3 className="font-700 text-[28px] leading-tight text-white">{p.name}</h3>
                <p className="text-[13px] mt-3 leading-relaxed text-muted">
                  <span className="text-white/80 font-medium">{c.plans.whoLabel}: </span>{p.forWho}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 flex-1">
                {p.includes.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="7" fill="rgba(140,244,238,0.15)"/>
                      <path d="M5 8l2 2 4-4" stroke="#8cf4ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-[13px] leading-snug text-white/85">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={planUrl(c, p.name)}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-3 rounded-full text-[14px] text-center ${
                  p.highlight ? primaryButton : 'border border-white/15 text-white font-semibold hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-colors'
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA final ──────────────────────────────────────────────────────────────
function FinalCTA({ c }: { c: Content }) {
  return (
    <section id="cta" className="scroll-mt-16 py-28 px-6 bg-ground-2 border-t border-white/[0.06] relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient"/>
      <div className="relative max-w-3xl mx-auto text-center">
        <Eyebrow className="mb-6">{c.finalCta.eyebrow}</Eyebrow>
        <h2 className="font-700 text-[clamp(32px,5.6vw,60px)] leading-[1.08] tracking-tight text-white mb-6">
          {c.finalCta.titleA}{' '}<br/>
          <span className="shimmer-text">{c.finalCta.titleB}</span>
        </h2>
        <p className="text-[18px] text-muted leading-relaxed mb-10 max-w-xl mx-auto">{c.finalCta.sub}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={contactUrl(c)} target="_blank" rel="noreferrer" className={`group flex items-center gap-2 text-[16px] px-10 py-4 rounded-full hover:scale-105 ${primaryButton}`}>
            {c.finalCta.cta}
            {arrow}
          </a>
          <a href={contactUrl(c)} target="_blank" rel="noreferrer" className="text-muted hover:text-white text-[15px] font-medium transition-colors">
            {c.finalCta.secondary}
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Portada de un país ─────────────────────────────────────────────────────
function Landing({ c }: { c: Content }) {
  useSeo(c, `/${c.country}`)
  return (
    <div className="bg-ground font-display">
      <Nav c={c} page="landing"/>
      <main>
        <Hero c={c}/>
        <Problem c={c}/>
        <Pillars c={c}/>
        <HowItWorks c={c}/>
        <Sources c={c}/>
        <Innova c={c}/>
        <UseCases c={c}/>
        <Trust c={c}/>
        <Plans c={c}/>
        <FinalCTA c={c}/>
      </main>
      <Footer c={c} page="landing"/>
    </div>
  )
}

// ── App: rutas /es, /co y sus páginas de privacidad ────────────────────────
export default function App() {
  const path = usePath()
  const route = resolveRoute(path)
  const redirectTo = route.kind === 'redirect' ? route.to : null

  useEffect(() => {
    if (!redirectTo) return
    // Ruta desconocida: no indexar antes de redirigir (la raíz "/" sí es válida)
    if (path !== '/') {
      const robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      robots.dataset.unknownRoute = 'true'
      document.head.appendChild(robots)
    }
    navigate(redirectTo, { replace: true })
  }, [redirectTo, path])

  // Ruta válida: quitar el noindex que dejó una ruta desconocida previa
  useEffect(() => {
    if (!redirectTo) document.head.querySelector('meta[data-unknown-route]')?.remove()
  }, [redirectTo])

  // Tras cambiar de ruta: ir a la sección del hash o al inicio
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo(0, 0)
  }, [path])

  if (route.kind === 'redirect') return null
  const content = contents[route.country]
  return route.kind === 'privacy' ? <Privacy c={content}/> : <Landing c={content}/>
}
