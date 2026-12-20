import { claims, getPlans, securityFeature } from './shared'
import type { Content } from './types'

const NBSP = String.fromCharCode(160)

const group = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')

// $ 1.234.500 (pesos colombianos, sin decimales)
const money = (value: number) => `$${NBSP}${group(String(Math.round(value)))}`

const co: Content = {
  country: 'co',
  htmlLang: 'es-CO',
  hreflang: 'es-CO',
  ogLocale: 'es_CO',
  name: 'Colombia',
  seo: {
    title: 'InnoApp | Tus ventas y facturas electrónicas, claras y al día',
    description:
      'InnoApp captura lo que imprime o exporta tu POS o tu ERP (tickets, XML de factura electrónica y PDF) y lo convierte en un panel de ventas y un asistente con IA. Pide una demo por WhatsApp.',
  },
  whatsappCountry: 'Hola, escribo desde Colombia.',
  nav: {
    links: [
      { label: 'Plataforma', href: '#plataforma' },
      { label: 'Ventajas', href: '#datos' },
      { label: 'Casos de uso', href: '#casos-de-uso' },
      { label: 'Planes', href: '#planes' },
    ],
    enter: 'Entrar',
    talk: 'Habla con nosotros',
    cta: 'Agenda una demo',
  },
  hero: {
    badge: 'Tus ventas y facturas electrónicas, claras y al día',
    titleA: 'Los datos',
    titleB: 'son tu ventaja',
    titleC: 'competitiva.',
    sub: 'InnoApp captura lo que imprime o exporta tu sistema de facturación, sea un POS o un ERP, y lo convierte en métricas claras y respuestas con IA. Para restaurantes, panaderías, tiendas y distribuidoras.',
    cta: 'Agenda una demo',
    demo: 'Prueba la demo interactiva',
    note: 'Habla con nosotros por WhatsApp · Sin compromiso',
    demoNote: 'Datos ficticios con fines de demostración · Usa los controles para recorrer cada paso.',
  },
  claims,
  featuresIntro: {
    eyebrow: 'Plataforma',
    title: 'Todo lo que se factura en tus sedes, en un solo panel.',
    sub: 'Restaurante, tienda, panadería o distribuidora: InnoApp convierte tus facturas en información clara para decidir cada día.',
  },
  features: [
    {
      tag: 'Captura automática',
      title: 'Cada factura, registrada sola',
      body: 'InnoApp recoge lo que tu sistema imprime o exporta: tickets del POS, XML de factura electrónica o PDF. Sin digitar nada ni armar planillas en Excel.',
    },
    {
      tag: 'Panel en el celular',
      title: 'Tus ventas, al día',
      body: 'Ventas, número de facturas, ticket promedio y evolución del día frente a ayer, disponibles desde el celular o el computador.',
    },
    {
      tag: 'Sedes',
      title: 'Compara todas tus sedes',
      body: 'Ranking de sedes y comparativas entre puntos de venta, para ver cuál va por debajo de su ritmo habitual. También por vendedor y por cliente.',
    },
    securityFeature,
    {
      tag: 'Asistente Innova',
      title: 'Pregúntale a tus datos',
      body: '«¿Qué sede vendió más hoy?» o «¿Por qué vendí menos ayer?». Escribe la pregunta y recibe la respuesta con las cifras de tus facturas, en español.',
    },
    {
      tag: 'Productos y pagos',
      title: 'Qué vendes, cuándo y cómo te pagan',
      body: 'Productos más vendidos, horas pico y medio de pago (efectivo, QR y más), con las notas crédito ya descontadas.',
    },
  ],
  how: {
    eyebrow: 'Cómo funciona',
    title: 'De la factura a la decisión.',
    steps: [
      {
        title: 'Conecta tu POS o tu ERP',
        body: 'InnoApp se instala junto a tu sistema de facturación y recoge lo que imprime o exporta. Sin cambiar de sistema ni tu forma de trabajar.',
      },
      {
        title: 'Procesamos cada factura',
        body: 'Las facturas se capturan automáticamente y se procesan en la nube: valores, productos, horas, sede y vendedor.',
      },
      {
        title: 'Decide con datos',
        body: 'Consulta el panel o pregúntale al asistente qué está pasando en tu negocio, desde el primer día.',
      },
    ],
  },
  integrations: {
    title: 'Funciona con lo que ya usas',
    items: [
      'Cualquier impresora de tickets (spool de Windows)',
      'Factura electrónica XML (DIAN)',
      'PDF de facturas',
      'Loggro',
      'Siesa UNO',
    ],
  },
  useCases: {
    eyebrow: 'Casos de uso',
    title: 'Así lo usan negocios como el tuyo',
    badge: 'Ejemplo',
    footnote: 'Escenarios ilustrativos de cómo funciona InnoApp. No corresponden a clientes concretos.',
    labels: { situation: 'Situación', sees: 'Lo que ve en InnoApp', decision: 'La decisión' },
    items: [
      {
        title: 'Restaurante de empanadas con POS',
        situation: 'El dueño espera al cierre de caja para saber cómo le fue.',
        sees: 'Las ventas del día y el medio de pago (efectivo vs. QR) desde el celular, sin esperar el cierre.',
        decision: 'Ajusta la producción y el cambio en caja durante el mismo día.',
      },
      {
        title: 'Distribuidora con ERP y vendedores',
        situation: 'Armar las ventas por vendedor y por cliente toma horas de Excel.',
        sees: 'Las facturas electrónicas se convierten solas en ventas por vendedor y por cliente, con las notas crédito restadas.',
        decision: 'Sabe a quién visitar y qué clientes dejaron de comprar.',
      },
      {
        title: 'Panadería con 3 sedes',
        situation: 'Un día las ventas bajan y nadie sabe bien por qué.',
        sees: 'Pregunta «¿por qué vendí menos ayer?» y recibe la respuesta con las cifras de sus facturas.',
        decision: 'Corrige la sede o el producto que explica la caída.',
      },
    ],
  },
  plans: {
    eyebrow: 'Planes',
    title: 'Elige cuántos indicadores necesitas.',
    sub: 'Cotiza el plan que encaja con tu negocio. Te respondemos por WhatsApp.',
    whoLabel: 'Para quién',
    items: getPlans({ phone: 'celular', creditNotes: 'Notas crédito descontadas', who: 'Negocios con varias sedes o vendedores.', peak: 'Horas punta por sede' }),
  },
  finalCta: {
    eyebrow: 'Hablemos',
    titleA: 'Convierte tus ventas',
    titleB: 'en decisiones.',
    sub: 'Escríbenos por WhatsApp y agendamos una demo.',
    cta: 'Agenda una demo',
    secondary: 'Habla con nosotros por WhatsApp →',
  },
  footer: {
    blurb: 'Tus ventas y facturas electrónicas, claras y al día.',
    slogan: 'Simple y eficiente',
    columns: [
      {
        title: 'Producto',
        links: [
          { label: 'Plataforma', href: '#plataforma' },
          { label: 'Integraciones', href: '#integraciones' },
          { label: 'Planes', href: '#planes' },
        ],
      },
      {
        title: 'Empresa',
        links: [
          { label: 'Casos de uso', href: '#casos-de-uso' },
          { label: 'Cómo funciona', href: '#como-funciona' },
          { label: 'Contacto', href: '#cta' },
        ],
      },
      {
        title: 'Recursos',
        links: [{ label: 'Demo interactiva', href: '#demo' }],
      },
    ],
    rights: 'Todos los derechos reservados.',
  },
  privacy: {
    title: 'Política de tratamiento de datos personales',
    updated: 'Última actualización: 20 de diciembre de 2026',
    back: 'Volver al inicio',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          'InnoApp es la responsable del tratamiento de los datos personales que nos facilitas a través de esta página y de WhatsApp.',
          'Puedes contactarnos por WhatsApp en el +34 627 981 146.',
        ],
      },
      {
        heading: 'Qué datos tratamos',
        paragraphs: [
          'Cuando nos escribes por WhatsApp tratamos tu número de teléfono, tu nombre si lo compartes y el contenido de tus mensajes.',
          'Esta página no tiene formularios ni cuentas de usuario. Los datos de ventas y facturas de nuestros clientes se tratan en la aplicación, no en esta página, y se rigen por el contrato de servicio con cada cliente, en el que InnoApp actúa como encargada del tratamiento.',
        ],
      },
      {
        heading: 'Finalidad y autorización',
        paragraphs: [
          'Usamos tus datos para responder a tu consulta, agendar una demo y enviarte la cotización de un plan. Al escribirnos autorizas el tratamiento de tus datos para estas finalidades, de acuerdo con la Ley 1581 de 2012 y el Decreto 1377 de 2013.',
          'No vendemos tus datos ni los usamos para decisiones automatizadas.',
        ],
      },
      {
        heading: 'Tus derechos como titular (habeas data)',
        paragraphs: [
          'Tienes derecho a conocer, actualizar y rectificar tus datos, a pedir prueba de la autorización, a ser informado sobre su uso, a revocar la autorización y solicitar la supresión de tus datos, y a presentar quejas ante la Superintendencia de Industria y Comercio (SIC).',
          'Puedes ejercer estos derechos escribiéndonos por WhatsApp. Atenderemos tus consultas y reclamos dentro de los plazos de la ley.',
        ],
      },
      {
        heading: 'Con quién los compartimos y transferencia internacional',
        paragraphs: [
          'Para la conversación usamos WhatsApp, de Meta, y nuestros servicios en la nube se encuentran fuera de Colombia. Esto implica una transferencia o transmisión internacional de datos, que realizamos con las garantías que exige la ley. No cedemos tus datos a otros terceros salvo obligación legal.',
        ],
      },
      {
        heading: 'Cuánto tiempo los conservamos',
        paragraphs: [
          'Conservamos la conversación mientras dure la relación comercial y, después, durante los plazos necesarios para atender posibles responsabilidades legales.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: ['Esta página no utiliza cookies de seguimiento ni de publicidad.'],
      },
      {
        heading: 'Cambios en esta política',
        paragraphs: ['Si cambiamos esta política, publicaremos aquí la versión actualizada con su fecha.'],
      },
    ],
  },
  demo: {
    money,
    question: '¿Qué sede vendió más hoy?',
    sourceLabel: 'POS',
    unitSingular: 'Factura',
    unitPlural: 'Facturas',
    metricsLabels: { sales: 'Ventas de hoy', units: 'Facturas procesadas', average: 'Ticket promedio' },
    metricsShort: { sales: 'Ventas hoy', units: 'Facturas', average: 'Ticket prom.' },
    activityTitle: 'Actividad reciente',
    activitySubtitle: 'Últimas facturas',
    itemsLabel: 'productos',
    receivingMessage: 'Recibiendo factura del POS de El Poblado…',
    capturedMessage: 'Factura capturada automáticamente',
    newTicket: { id: 'FE-0328', branch: 'El Poblado', terminal: 'Caja 2', items: 3, amount: 38500, time: 'ahora' },
    recentTickets: [
      { id: 'FE-0327', branch: 'Laureles', terminal: 'Caja 1', items: 2, amount: 24900, time: 'hace 1 min' },
      { id: 'FE-0326', branch: 'Envigado', terminal: 'Caja 1', items: 5, amount: 61200, time: 'hace 2 min' },
      { id: 'FE-0325', branch: 'El Poblado', terminal: 'Caja 3', items: 2, amount: 32400, time: 'hace 4 min' },
      { id: 'FE-0324', branch: 'Laureles', terminal: 'Caja 2', items: 3, amount: 45800, time: 'hace 5 min' },
    ],
    branches: [
      { name: 'El Poblado', before: 5181500, after: 5220000, yesterday: 4420000, status: 'online' },
      { name: 'Laureles', before: 3946000, after: 3946000, yesterday: 3750000, status: 'online' },
      { name: 'Envigado', before: 2672000, after: 2672000, yesterday: 2820000, status: 'slow' },
    ],
    totals: { before: { sales: 11799500, units: 327 }, after: { sales: 11838000, units: 328 } },
    deltas: { sales: 7.7, units: 5.1, average: 2.5 },
    hours: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h'],
    todayUntilNow: [430000, 1370000, 2650000, 4230000, 6380000, 7990000, 10050000],
    yesterdayCumulative: [400000, 1260000, 2450000, 3950000, 5890000, 7390000, 9280000, 10990000],
    chartMax: 12600000,
    branchesTitle: 'Sedes',
  },
}

export default co
