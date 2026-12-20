import { contents } from '../content'
import type { Country } from '../content/types'
import { navigate } from '../lib/router'

// Banderas en SVG: los emojis de bandera no se ven en Windows
function Flag({ country }: { country: Country }) {
  return (
    <svg viewBox="0 0 24 16" className="w-5 h-[14px] rounded-[2px] shrink-0" aria-hidden="true">
      {country === 'es' ? (
        <>
          <rect width="24" height="16" fill="#aa151b"/>
          <rect y="4" width="24" height="8" fill="#f1bf00"/>
        </>
      ) : (
        <>
          <rect width="24" height="16" fill="#fcd116"/>
          <rect y="8" width="24" height="4" fill="#003893"/>
          <rect y="12" width="24" height="4" fill="#ce1126"/>
        </>
      )}
    </svg>
  )
}

// Sección visible al cambiar de país: la última cuyo inicio ya pasó la cabecera
const currentSection = () => {
  let current = ''
  // section[id] en orden de documento: la última cuyo inicio ya pasó la cabecera
  for (const el of document.querySelectorAll<HTMLElement>('section[id]')) {
    if (el.getBoundingClientRect().top <= 120) current = el.id
  }
  return current
}

export default function CountrySwitch({ country, page, className = '' }: {
  country: Country
  page: 'landing' | 'privacy'
  className?: string
}) {
  const pick = (target: Country) => {
    if (target === country) return
    if (page === 'privacy') navigate(`/${target}/privacidad`)
    else {
      const section = currentSection()
      navigate(`/${target}${section && section !== 'inicio' ? `#${section}` : ''}`)
    }
  }

  return (
    <div role="group" aria-label="País" className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 ${className}`}>
      {(['es', 'co'] as const).map(code => {
        const selected = code === country
        return (
          <a
            key={code}
            href={`/${code}${page === 'privacy' ? '/privacidad' : ''}`}
            hrefLang={contents[code].hreflang}
            aria-current={selected ? 'true' : undefined}
            aria-label={contents[code].name}
            onClick={event => {
              event.preventDefault()
              pick(code)
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 max-[359px]:px-2 py-1.5 text-[12px] font-medium transition-colors ${
              selected ? 'bg-brand-dark2 text-white' : 'text-muted hover:text-white'
            }`}
          >
            <Flag country={code}/>
            <span className="max-[359px]:sr-only">{code.toUpperCase()}</span>
          </a>
        )
      })}
    </div>
  )
}
