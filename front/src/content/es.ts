import { getPlans, trust } from './shared'
import type { Content } from './types'

const NBSP = String.fromCharCode(160)

const group = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')

// 1.234,50 €
const money = (value: number, decimals = 0) => {
  const [int, dec] = value.toFixed(decimals).split('.')
  return `${group(int)}${dec ? `,${dec}` : ''}${NBSP}€`
}

const es: Content = {
  country: 'es',
  htmlLang: 'es-ES',
  hreflang: 'es-ES',
  ogLocale: 'es_ES',
  name: 'España',
  seo: {
    title: 'InnoApp España | Especialistas en integración de datos',
    description:
      'Leemos, centralizamos y ponemos en un solo lugar los datos de tu negocio. Consúltalos desde el móvil. Pide una demo por WhatsApp.',
  },
  whatsappCountry: 'Hola, escribo desde España.',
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
    note: 'Conectamos los datos de tu negocio. Tú los ves en el móvil.',
    demoNote: 'Datos ficticios con fines de demostración · Usa los controles para recorrer cada paso.',
  },
  problem: {
    eyebrow: 'El problema',
    title: 'Tienes los datos. Falta juntarlos.',
    body: 'Hoy, para saber cómo va tu negocio, hay que buscar los datos en varios sitios. InnoApp los lee y los junta por ti.',
  },
  pillarsIntro: {
    eyebrow: 'Plataforma',
    title: 'Tus datos, de principio a fin.',
    sub: 'Nosotros los juntamos y los ordenamos. Tú los consultas y decides.',
  },
  pillars: [
    { title: 'Leemos', body: 'Recogemos automáticamente los datos que tu negocio ya genera, sin teclear nada ni cambiar tu forma de trabajar.' },
    { title: 'Centralizamos', body: 'Las cifras de todos tus locales, con el mismo orden y comparables entre sí.' },
    { title: 'Gestionas y decides', body: 'Un panel en el móvil y, desde el plan Varios locales, un asistente con IA para consultarlos.' },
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
        body: 'Tu actividad se lee y se ordena sin que nadie teclee.',
      },
      {
        title: 'Consultas desde el móvil',
        body: 'Mira el panel y entérate de qué está pasando en tu negocio.',
      },
    ],
  },
  sources: {
    eyebrow: 'Fuentes',
    title: 'Los datos de tu negocio, en un solo lugar',
    items: [
      { title: 'Los de cada día', body: 'Lo que tu negocio registra mientras trabaja.' },
      { title: 'Los de cada local', body: 'Cada local por separado y todos juntos.' },
      { title: 'Los que tienes en otros sitios', body: 'Cuéntanos dónde están y revisamos contigo si podemos leerlos.' },
    ],
    other: '¿Tienes otra fuente? Cuéntanos y lo evaluamos',
  },
  innova: {
    eyebrow: 'Innova',
    title: 'Pregúntale a tus datos',
    sub: 'Innova es el asistente con IA de InnoApp. Escribes tu pregunta en español y te responde con tus cifras.',
    badge: 'Ejemplo',
    question: '¿Qué local va más flojo hoy?',
    answer: `Chamberí. Lleva ${money(2272)}, un 4${NBSP}% menos que ayer. Gran Vía va primero con ${money(3240)}, un 18${NBSP}% más.`,
    footnote: 'Cifras ficticias, las mismas de la demo. Innova está incluido desde el plan Varios locales.',
  },
  useCases: {
    eyebrow: 'Casos de uso',
    title: 'Así funcionaría en un negocio como el tuyo',
    badge: 'Ejemplo',
    footnote: 'Escenarios ilustrativos de cómo funciona InnoApp. No corresponden a clientes concretos.',
    labels: { scattered: 'Datos repartidos', together: 'Juntos en InnoApp', decision: 'La decisión' },
    items: [
      {
        title: 'Panadería con 4 locales en Madrid',
        scattered: 'Cada local guarda lo suyo y hay que llamar a los encargados para saber cómo va el día.',
        together: 'Los cuatro locales en un mismo lugar. Pregunta «¿qué vendí menos esta semana?» y recibe la respuesta con sus cifras.',
        decision: 'Ajusta la hornada del día siguiente.',
      },
      {
        title: 'Bar de tapas con 2 cajas',
        scattered: 'Lo que pasa en cada turno queda repartido entre las dos cajas.',
        together: 'Las dos cajas juntas, con las horas punta de cada día de la semana.',
        decision: 'Cuadra los turnos con los picos reales.',
      },
      {
        title: 'Tienda de barrio',
        scattered: 'Lo que sale cada día está en los tickets y las compras se deciden de memoria.',
        together: 'Los productos más vendidos y el ticket medio, al día en el móvil.',
        decision: 'Decide qué reponer y qué dejar de comprar.',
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
      phone: 'móvil',
      one: 'Un local',
      many: 'Varios locales',
      custom: 'A medida',
      site: 'local',
      sites: 'locales',
      oneSite: 'un solo local',
      manySites: 'varios locales',
      average: 'ticket medio',
      reading: 'Lectura automática de los datos de tu local',
      peakHours: 'Horas punta',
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
    title: 'Política de privacidad',
    updated: 'Última actualización: 20 de diciembre de 2026',
    back: 'Volver al inicio',
    sections: [
      {
        heading: 'Quién es el responsable',
        paragraphs: [
          'InnoApp es la responsable del tratamiento de los datos personales que nos facilitas a través de esta web y de WhatsApp.',
          'Puedes contactarnos por WhatsApp en el +34 627 981 146.',
        ],
      },
      {
        heading: 'Qué datos tratamos',
        paragraphs: [
          'Cuando nos escribes por WhatsApp tratamos tu número de teléfono, tu nombre si lo compartes y el contenido de tus mensajes.',
          'Esta web no tiene formularios ni cuentas de usuario. Los datos de ventas de nuestros clientes se tratan en la aplicación, no en esta web, y se rigen por el contrato de servicio con cada cliente, en el que InnoApp actúa como encargada del tratamiento.',
        ],
      },
      {
        heading: 'Para qué y con qué base legal',
        paragraphs: [
          'Usamos tus datos para responder a tu consulta, agendar una demo y enviarte la cotización de un plan. La base legal es tu consentimiento al escribirnos y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).',
          'No usamos tus datos para decisiones automatizadas ni los vendemos a terceros.',
        ],
      },
      {
        heading: 'Cuánto tiempo los conservamos',
        paragraphs: [
          'Conservamos la conversación mientras dure la relación comercial y, después, durante los plazos necesarios para atender posibles responsabilidades legales.',
        ],
      },
      {
        heading: 'Con quién los compartimos',
        paragraphs: [
          'Para la conversación usamos WhatsApp, de Meta, que puede tratar datos fuera del Espacio Económico Europeo con las garantías que establece la normativa. No cedemos tus datos a otros terceros salvo obligación legal.',
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          'Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiéndonos por WhatsApp. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).',
          'Esta política se rige por el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: ['Esta web no utiliza cookies de seguimiento ni de publicidad.'],
      },
      {
        heading: 'Cambios en esta política',
        paragraphs: ['Si cambiamos esta política, publicaremos aquí la versión actualizada con su fecha.'],
      },
    ],
  },
  demo: {
    money,
    question: '¿Qué local vende más hoy?',
    unitSingular: 'Ticket',
    metricsLabels: { sales: 'Ventas de hoy', units: 'Tickets procesados', average: 'Ticket medio' },
    metricsShort: { sales: 'Ventas hoy', units: 'Tickets', average: 'Ticket medio' },
    activityTitle: 'Actividad reciente',
    activitySubtitle: 'Últimos tickets',
    itemsLabel: 'artículos',
    receivingMessage: 'Recibiendo ticket de la caja de Gran Vía…',
    capturedMessage: 'Ticket capturado automáticamente',
    newTicket: { id: '0328', branch: 'Gran Vía', terminal: 'Caja 2', items: 3, amount: 38, time: 'ahora' },
    recentTickets: [
      { id: '0327', branch: 'Malasaña', terminal: 'Caja 1', items: 2, amount: 18.9, time: 'hace 1 min' },
      { id: '0326', branch: 'Chamberí', terminal: 'Caja 1', items: 5, amount: 42.1, time: 'hace 2 min' },
      { id: '0325', branch: 'Gran Vía', terminal: 'Caja 3', items: 2, amount: 27.4, time: 'hace 4 min' },
      { id: '0324', branch: 'Malasaña', terminal: 'Caja 2', items: 3, amount: 31.2, time: 'hace 5 min' },
    ],
    branches: [
      { name: 'Gran Vía', before: 3202, after: 3240, yesterday: 2746, status: 'online' },
      { name: 'Malasaña', before: 2946, after: 2946, yesterday: 2703, status: 'online' },
      { name: 'Chamberí', before: 2272, after: 2272, yesterday: 2367, status: 'slow' },
    ],
    totals: { before: { sales: 8420, units: 327 }, after: { sales: 8458, units: 328 } },
    yesterdayUnits: 312,
    hours: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h'],
    todayUntilNow: [310, 980, 1890, 3020, 4560, 5710, 7170],
    yesterdayCumulative: [290, 900, 1750, 2820, 4210, 5280, 6630, 7816],
    chartMax: 9000,
  },
}

export default es
