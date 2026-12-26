import type { Plan } from './types'

export const WA_PHONE = '34627981146'
export const APP_URL = 'https://app.theinnoapp.com'
export const SITE_URL = 'https://www.theinnoapp.com'

export const trust = {
  title: 'Tus datos son tuyos',
  body: 'Separados de los de cualquier otro negocio, cifrados y alojados en AWS.',
}

// Planes sin precios: se diferencian por el tamaño del negocio
export interface PlanVocab {
  phone: string
  one: string
  many: string
  custom: string
  site: string
  sites: string
  oneSite: string
  manySites: string
  average: string
  creditNotes?: string // solo donde aplica
  peakHours: string
}

export const getPlans = ({ phone, one, many, custom, site, sites, oneSite, manySites, average, creditNotes, peakHours }: PlanVocab): Plan[] => [
  {
    name: one,
    forWho: `Un negocio con ${oneSite} que quiere tener sus datos en orden.`,
    includes: [
      'Lectura automática de tus tickets y facturas',
      'Todos tus datos en un solo lugar',
      `Panel en el ${phone}`,
      `Ventas, número de ventas y ${average}`,
      'Ventas por hora, por día de la semana y por medio de pago',
      'Productos más vendidos',
      'Comparativa con ayer',
      'Filtro por período: hoy, semana y mes',
    ],
    cta: 'Cotiza tu plan',
  },
  {
    name: many,
    forWho: `Negocios con ${manySites} o vendedores.`,
    includes: [
      `Todo lo del plan ${one}`,
      `Comparación y ranking entre ${sites}`,
      'Comparativa con la semana anterior',
      'Ventas por cliente y, si tu factura lo trae, por vendedor',
      ...(creditNotes ? [creditNotes] : []),
      `${peakHours} por ${site}`,
      'Asistente Innova: pregúntale a tus datos',
      'Reportes en PDF y CSV',
    ],
    cta: 'Cotiza tu plan',
    highlight: true,
  },
  {
    name: custom,
    forWho: 'Cadenas, distribuidoras y negocios con necesidades propias.',
    includes: [
      `Todo lo del plan ${many}`,
      'Fuentes de datos a la medida, que evaluamos contigo',
      'Indicadores a la medida',
      'Acompañamiento a la medida',
    ],
    cta: 'Habla con nosotros',
  },
]
