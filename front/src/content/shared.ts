import type { Plan } from './types'

export const WA_PHONE = '34627981146'
export const APP_URL = 'https://app.theinnoapp.com'
export const SITE_URL = 'https://www.theinnoapp.com'

// Afirmaciones verificables, sin cifras (ticker y franja de datos)
export const claims = [
  'Sin cambiar tu sistema de ventas',
  'Instalación en una visita',
  'Ves tus ventas el mismo día',
  'Pregunta en español, responde con tus datos',
]

export const securityFeature = {
  tag: 'Seguridad',
  title: 'Tus datos, solo tuyos',
  body: 'Tus datos en la nube de AWS, cifrados y separados por negocio. Solo tú y quien autorices ven tu información.',
}

// Planes sin precios: se diferencian por la cantidad de indicadores
export interface PlanVocab {
  phone: string
  creditNotes: string
  who: string
  peak: string
}

export const getPlans = ({ phone, creditNotes, who, peak }: PlanVocab): Plan[] => [
  {
    name: 'Esencial',
    indicators: '10 indicadores',
    forWho: 'Un solo punto de venta que quiere ver sus ventas al día.',
    includes: [
      'Captura automática (tickets o facturas)',
      `Panel en el ${phone}`,
      'Ventas, número de ventas y ticket medio',
      'Ventas por hora, por día de la semana y por medio de pago',
      'Productos más vendidos',
      'Comparativa con ayer y con la semana anterior',
      'Filtro por período: hoy, semana, mes y trimestre',
    ],
    cta: 'Cotiza tu plan',
  },
  {
    name: 'Crecimiento',
    indicators: '15 indicadores',
    forWho: who,
    includes: [
      'Todo lo de Esencial',
      'Ventas por sucursal y ranking',
      'Ventas por vendedor y por cliente',
      creditNotes,
      peak,
      'Asistente Innova: pregunta en español',
      'Reportes en PDF y CSV',
    ],
    cta: 'Cotiza tu plan',
    highlight: true,
  },
  {
    name: 'Empresa',
    indicators: '20+ indicadores',
    forWho: 'Cadenas, distribuidoras y necesidades a medida.',
    includes: [
      'Todo lo de Crecimiento',
      'Avisos proactivos de Innova',
      'Vistas por usuario: cada persona ve sus indicadores',
      'Indicadores a medida',
      'Acompañamiento en la instalación',
    ],
    cta: 'Habla con nosotros',
  },
]
