export type Country = 'es' | 'co'

export interface Plan {
  name: string
  forWho: string
  includes: string[]
  cta: string
  highlight?: boolean
}

export interface UseCase {
  title: string
  scattered: string
  together: string
  decision: string
}

export interface TitledText {
  title: string
  body: string
}

export interface Branch {
  name: string
  before: number
  after: number
  yesterday: number
  status: 'online' | 'slow'
}

export interface DemoTicket {
  id: string
  branch: string
  terminal: string
  items: number
  amount: number
  time: string
}

export interface DemoContent {
  /** Formatea importes con la moneda del país. */
  money: (value: number, decimals?: number) => string
  question: string
  unitSingular: string // "Ticket" / "Factura"
  unitPlural: string // "Tickets" / "Facturas"
  metricsLabels: { sales: string; units: string; average: string }
  metricsShort: { sales: string; units: string; average: string }
  activityTitle: string
  activitySubtitle: string
  itemsLabel: string
  receivingMessage: string
  capturedMessage: string
  newTicket: DemoTicket
  recentTickets: DemoTicket[]
  branches: Branch[]
  totals: { before: { sales: number; units: number }; after: { sales: number; units: number } }
  deltas: { sales: number; units: number; average: number }
  hours: string[]
  todayUntilNow: number[]
  yesterdayCumulative: number[]
  chartMax: number
  branchesTitle: string
}

export interface Content {
  country: Country
  htmlLang: string
  hreflang: string
  ogLocale: string
  name: string // nombre del país
  seo: { title: string; description: string }
  whatsappCountry: string // "Hola, escribo desde Colombia"
  nav: { links: { label: string; href: string }[]; enter: string; cta: string }
  hero: { badge: string; titleA: string; titleB: string; sub: string; cta: string; demo: string; note: string; demoNote: string }
  problem: { eyebrow: string; title: string; body: string }
  pillarsIntro: { eyebrow: string; title: string; sub: string }
  pillars: TitledText[]
  how: { eyebrow: string; title: string; steps: TitledText[] }
  sources: { eyebrow: string; title: string; items: TitledText[]; other: string }
  innova: { eyebrow: string; title: string; sub: string; badge: string; question: string; answer: string; footnote: string }
  useCases: { eyebrow: string; title: string; badge: string; footnote: string; labels: { scattered: string; together: string; decision: string }; items: UseCase[] }
  trust: { eyebrow: string; title: string; body: string }
  plans: { eyebrow: string; title: string; sub: string; whoLabel: string; items: Plan[] }
  finalCta: { eyebrow: string; titleA: string; titleB: string; sub: string; cta: string; secondary: string }
  footer: { blurb: string; slogan: string; columns: { title: string; links: { label: string; href: string }[] }[]; rights: string }
  privacy: { title: string; updated: string; back: string; sections: { heading: string; paragraphs: string[] }[] }
  demo: DemoContent
}
