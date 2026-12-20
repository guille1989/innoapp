import { WA_PHONE } from '../content/shared'
import type { Content } from '../content/types'

export const whatsappUrl = (message: string) => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`

export const contactUrl = (c: Content) =>
  whatsappUrl(`${c.whatsappCountry} Quiero información sobre InnoApp y agendar una demo.`)

export const planUrl = (c: Content, planName: string, indicators: string) =>
  whatsappUrl(`${c.whatsappCountry} Quiero cotizar el plan ${planName} (${indicators}) de InnoApp.`)
