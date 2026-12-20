import Link from '../components/Link'
import { Footer, Nav } from '../components/SiteChrome'
import type { Content } from '../content/types'
import { useSeo } from '../lib/seo'

// NOTA LEGAL: el texto de privacidad (src/content/es.ts y co.ts, clave `privacy`) es una plantilla base.
// Debe revisarlo alguien con criterio legal antes de publicar. Faltan, entre otros, la razón social y el
// NIT/CIF del responsable, el domicilio y un canal de contacto formal (correo) para ejercer derechos.
export default function Privacy({ c }: { c: Content }) {
  useSeo(c, `/${c.country}/privacidad`, `${c.privacy.title} | InnoApp`)

  return (
    <div className="bg-ground font-display">
      <Nav c={c} page="privacy"/>
      <main className="pt-32 pb-24 px-6 min-h-[70vh]">
        <article className="max-w-3xl mx-auto">
          <Link href={`/${c.country}`} className="text-[14px] text-brand-primary hover:underline">
            ← {c.privacy.back}
          </Link>
          <h1 className="mt-6 font-700 text-[clamp(30px,5vw,44px)] leading-tight tracking-tight text-white">{c.privacy.title}</h1>
          <p className="mt-3 font-mono-data text-[12px] text-muted">{c.privacy.updated}</p>

          <div className="mt-10 flex flex-col gap-8">
            {c.privacy.sections.map(section => (
              <section key={section.heading}>
                <h2 className="font-600 text-[19px] text-white mb-3">{section.heading}</h2>
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph} className="text-[15px] text-muted leading-relaxed mb-3">{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer c={c} page="privacy"/>
    </div>
  )
}
