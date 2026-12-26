import { getPlans, trust } from './shared'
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
    title: 'InnoApp Colombia | Especialistas en integración de datos',
    description:
      'Leemos, centralizamos y ponemos en un solo lugar los datos de tu negocio. Consúltalos desde el celular. Pide una demo por WhatsApp.',
  },
  whatsappCountry: 'Hola, escribo desde Colombia.',
  nav: {
    links: [
      { label: 'Plataforma', href: '#plataforma' },
      { label: 'Innova', href: '#innova' },
      { label: 'Casos de uso', href: '#casos-de-uso' },
      { label: 'Planes', href: '#planes' },
    ],
    enter: 'Entrar',
    cta: 'Agenda una demo',
  },
  hero: {
    badge: 'Especialistas en integración de datos',
    titleA: 'Tus datos son tu negocio.',
    titleB: 'Ordenarlos es lo nuestro.',
    sub: 'Leemos, centralizamos y ponemos en un solo lugar los datos de tu negocio, sin teclear nada, listos para decidir.',
    cta: 'Agenda una demo',
    demo: 'Prueba la demo interactiva',
    note: 'Conectamos tu caja y tus facturas. Tú lo ves todo en el celular.',
    demoNote: 'Datos ficticios con fines de demostración · Usa los controles para recorrer cada paso.',
  },
  problem: {
    eyebrow: 'El problema',
    title: 'Tienes los datos. Falta juntarlos.',
    body: 'Hoy, para saber cómo va tu negocio, hay que revisar la caja, buscar facturas y abrir archivos. InnoApp los lee y los junta por ti.',
  },
  pillarsIntro: {
    eyebrow: 'Plataforma',
    title: 'Tus datos, de principio a fin.',
    sub: 'Nosotros los juntamos y los ordenamos. Tú los consultas y decides.',
  },
  pillars: [
    { title: 'Leemos', body: 'Recogemos automáticamente los datos que tu negocio ya genera, sin teclear nada ni cambiar tu forma de trabajar.' },
    { title: 'Centralizamos', body: 'Las cifras de todas tus sedes, con el mismo orden y comparables entre sí.' },
    { title: 'Gestionas y decides', body: 'Un panel en el celular y, desde el plan Varias sedes, un asistente con IA para consultarlos.' },
  ],
  how: {
    eyebrow: 'Cómo funciona',
    title: 'De datos sueltos a decisiones.',
    steps: [
      {
        title: 'Conectamos tus fuentes',
        body: 'Revisamos contigo qué usa tu negocio y dejamos la conexión lista.',
      },
      {
        title: 'Tus datos llegan solos',
        body: 'Cada venta se lee y se ordena sin que nadie teclee.',
      },
      {
        title: 'Consultas desde el celular',
        body: 'Mira el panel y entérate de qué está pasando en tu negocio.',
      },
    ],
  },
  sources: {
    eyebrow: 'Fuentes',
    title: 'Tu caja, tus facturas, tus archivos: en un solo lugar',
    items: [
      { title: 'Tu caja', body: 'Lo que imprime tu caja en cada venta.' },
      { title: 'Tus facturas', body: 'Tus facturas electrónicas, con su cliente y sus productos.' },
      { title: 'Tus archivos', body: 'Los archivos de facturación que tu sistema ya genera, previa revisión.' },
    ],
    other: '¿Tienes otra fuente? Cuéntanos y lo evaluamos',
  },
  innova: {
    eyebrow: 'Innova',
    title: 'Pregúntale a tus datos',
    sub: 'Innova es el asistente con IA de InnoApp. Escribes tu pregunta en español y te responde con tus cifras.',
    badge: 'Ejemplo',
    question: '¿Qué sede va más floja hoy?',
    answer: `Envigado. Lleva ${money(2672000)}, un 5${NBSP}% menos que ayer. El Poblado va primera con ${money(5220000)}, un 18${NBSP}% más.`,
    footnote: 'Cifras ficticias, las mismas de la demo. Innova está incluido desde el plan Varias sedes.',
  },
  useCases: {
    eyebrow: 'Casos de uso',
    title: 'Así funcionaría en un negocio como el tuyo',
    badge: 'Ejemplo',
    footnote: 'Escenarios ilustrativos de cómo funciona InnoApp. No corresponden a clientes concretos.',
    labels: { scattered: 'Datos regados', together: 'Juntos en InnoApp', decision: 'La decisión' },
    items: [
      {
        title: 'Restaurante de empanadas con una caja',
        scattered: 'Lo que se cobra en efectivo y por QR se queda en la caja y solo se revisa al cierre.',
        together: 'Las ventas del día y el medio de pago en un solo panel, desde el celular.',
        decision: 'Ajusta la producción y el cambio en caja el mismo día.',
      },
      {
        title: 'Distribuidora con vendedores',
        scattered: 'Las facturas están en un sistema y los resúmenes se arman a mano en Excel.',
        together: 'Las facturas electrónicas llegan solas y se ordenan por cliente y, si la factura lo trae, por vendedor, con las notas crédito restadas.',
        decision: 'Sabe a quién visitar y qué clientes dejaron de comprar.',
      },
      {
        title: 'Panadería con 3 sedes',
        scattered: 'Cada sede tiene su caja y nadie ve el conjunto.',
        together: 'Las tres sedes en un mismo lugar. Pregunta «¿por qué vendí menos ayer?» y recibe la respuesta con sus cifras.',
        decision: 'Corrige la sede o el producto que explica la caída.',
      },
    ],
  },
  trust: { eyebrow: 'Confianza', ...trust },
  plans: {
    eyebrow: 'Planes',
    title: 'Un plan según cómo es tu negocio.',
    sub: 'Cotiza el que encaja contigo. Te respondemos por WhatsApp.',
    whoLabel: 'Para quién',
    items: getPlans({
      phone: 'celular',
      one: 'Una sede',
      many: 'Varias sedes',
      custom: 'A la medida',
      site: 'sede',
      sites: 'sedes',
      oneSite: 'una sola sede',
      manySites: 'varias sedes',
      average: 'ticket promedio',
      reading: 'Lectura automática de tus tickets y facturas',
      creditNotes: 'Notas crédito descontadas',
      peakHours: 'Horas pico',
    }),
  },
  finalCta: {
    eyebrow: 'Hablemos',
    titleA: 'Convierte tus datos',
    titleB: 'en decisiones.',
    sub: 'Escríbenos por WhatsApp y agendamos una demo.',
    cta: 'Agenda una demo',
    secondary: 'Habla con nosotros por WhatsApp →',
  },
  footer: {
    blurb: 'Especialistas en integración de datos para tu negocio.',
    slogan: 'Simple y eficiente',
    columns: [
      {
        title: 'Producto',
        links: [
          { label: 'Plataforma', href: '#plataforma' },
          { label: 'Fuentes', href: '#fuentes' },
          { label: 'Innova', href: '#innova' },
          { label: 'Planes', href: '#planes' },
        ],
      },
      {
        title: 'Empresa',
        links: [
          { label: 'Cómo funciona', href: '#como-funciona' },
          { label: 'Casos de uso', href: '#casos-de-uso' },
          { label: 'Confianza', href: '#confianza' },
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
    unitSingular: 'Factura',
    metricsLabels: { sales: 'Ventas de hoy', units: 'Facturas procesadas', average: 'Ticket promedio' },
    metricsShort: { sales: 'Ventas hoy', units: 'Facturas', average: 'Ticket prom.' },
    activityTitle: 'Actividad reciente',
    activitySubtitle: 'Últimas facturas',
    itemsLabel: 'productos',
    receivingMessage: 'Recibiendo factura de la caja de El Poblado…',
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
    yesterdayUnits: 312,
    hours: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h'],
    todayUntilNow: [430000, 1370000, 2650000, 4230000, 6380000, 7990000, 10050000],
    yesterdayCumulative: [400000, 1260000, 2450000, 3950000, 5890000, 7390000, 9280000, 10990000],
    chartMax: 12600000,
  },
}

export default co
