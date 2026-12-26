import { WA_PHONE } from '../content/shared'
import type { Content } from '../content/types'

export const whatsappUrl = (message: string) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`

export const contactUrl = (c: Content) =>
  whatsappUrl(`${c.whatsappCountry} Quiero agendar una demo de InnoApp para integrar los datos de mi negocio.`)

export const planUrl = (c: Content, planName: string) =>
  whatsappUrl(`${c.whatsappCountry} Quiero cotizar el plan «${planName}» de InnoApp.`)

export const sourceUrl = (c: Content) =>
  whatsappUrl(`${c.whatsappCountry} Tengo otra fuente de datos y quiero saber si InnoApp la puede integrar.`)
