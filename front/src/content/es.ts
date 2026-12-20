import { claims, getPlans, securityFeature } from './shared'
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
    title: 'InnoApp | Analítica de ventas para negocios con TPV',
    description:
      'InnoApp captura lo que imprime tu TPV y lo convierte en un panel de ventas y un asistente con IA para decidir mejor cada día. Pide una demo por WhatsApp.',
  },
  whatsappCountry: 'Hola, escribo desde España.',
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
    badge: 'Analítica de ventas para negocios con TPV',
    titleA: 'Los datos',
    titleB: 'son tu ventaja',
    titleC: 'competitiva.',
    sub: 'InnoApp captura automáticamente los tickets de tu TPV y los convierte en métricas claras y respuestas con IA. Para hostelería, tiendas y cadenas de cualquier tamaño.',
    cta: 'Agenda una demo',
    demo: 'Prueba la demo interactiva',
    note: 'Habla con nosotros por WhatsApp · Sin compromiso',
    demoNote: 'Datos ficticios con fines de demostración · Usa los controles para recorrer cada paso.',
  },
  claims,
  featuresIntro: {
    eyebrow: 'Plataforma',
    title: 'Todo lo que pasa en tus cajas, en un solo panel.',
    sub: 'Hostelería, tienda o una cadena con varios locales: InnoApp convierte la actividad de tu TPV en información clara para decidir cada día.',
  },
  features: [
    {
      tag: 'Captura automática',
      title: 'Cada ticket, registrado solo',
      body: 'InnoApp recoge los tickets de tu TPV en cuanto se imprimen. Sin exportar archivos, sin hojas de cálculo y sin teclear nada a mano.',
    },
    {
      tag: 'Panel en el móvil',
      title: 'Tus ventas, al día',
      body: 'Ventas, tickets, ticket medio y evolución del día frente a ayer, disponibles desde el móvil o el ordenador.',
    },
    {
      tag: 'Sucursales',
      title: 'Compara todos tus locales',
      body: 'Ranking de sucursales y comparativas entre locales, para ver cuál va por debajo de su ritmo habitual. Ideal para cadenas y franquicias.',
    },
    securityFeature,
    {
      tag: 'Asistente Innova',
      title: 'Pregunta a tus datos',
      body: '«¿Qué local vende más hoy?» o «¿Cómo vamos frente a la semana pasada?». Escribe la pregunta y recibe la respuesta con tus cifras, en español.',
    },
    {
      tag: 'Productos',
      title: 'Qué vendes y cuándo lo vendes',
      body: 'Productos más vendidos, horas punta y días de la semana para ajustar compras, turnos y promociones con datos reales.',
    },
  ],
  how: {
    eyebrow: 'Cómo funciona',
    title: 'Del ticket a la decisión.',
    steps: [
      {
        title: 'Conecta tu TPV',
        body: 'InnoApp se instala junto a tu TPV y recoge lo que imprime. Sin cambiar de TPV ni tu forma de trabajar.',
      },
      {
        title: 'Procesamos cada ticket',
        body: 'Los tickets se capturan automáticamente y se procesan en la nube: importes, productos, horas y sucursal.',
      },
      {
        title: 'Decide con datos',
        body: 'Consulta el panel o pregunta al asistente qué está pasando en tu negocio, desde el primer día.',
      },
    ],
  },
  integrations: {
    title: 'Funciona con lo que ya usas',
    items: ['Cualquier TPV que imprima tickets en Windows', 'PDF de facturas'],
  },
  useCases: {
    eyebrow: 'Casos de uso',
    title: 'Así lo usan negocios como el tuyo',
    badge: 'Ejemplo',
    footnote: 'Escenarios ilustrativos de cómo funciona InnoApp. No corresponden a clientes concretos.',
    labels: { situation: 'Situación', sees: 'Lo que ve en InnoApp', decision: 'La decisión' },
    items: [
      {
        title: 'Panadería con 4 locales en Madrid',
        situation: 'Cada mañana necesita saber cómo va cada local sin llamar a los encargados.',
        sees: 'Qué local va por debajo de su ritmo. Pregunta «¿qué vendí menos esta semana?» y recibe la respuesta con sus cifras.',
        decision: 'Ajusta la hornada del día siguiente.',
      },
      {
        title: 'Bar de tapas con 2 TPV',
        situation: 'Los turnos se organizan por intuición y a veces sobra o falta gente.',
        sees: 'Las horas punta de cada día de la semana, comparadas entre los dos TPV.',
        decision: 'Cuadra los turnos con los picos reales.',
      },
      {
        title: 'Tienda de barrio',
        situation: 'Quiere saber qué se vende de verdad sin abrir una hoja de cálculo.',
        sees: 'Los productos estrella y el ticket medio, siempre actualizados.',
        decision: 'Decide qué reponer y qué dejar de comprar.',
      },
    ],
  },
  plans: {
    eyebrow: 'Planes',
    title: 'Elige cuántos indicadores necesitas.',
    sub: 'Cotiza el plan que encaja con tu negocio. Te respondemos por WhatsApp.',
    whoLabel: 'Para quién',
    items: getPlans({ phone: 'móvil', creditNotes: 'Abonos y devoluciones descontados', who: 'Negocios con varios locales o vendedores.', peak: 'Horas punta por local' }),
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
    blurb: 'Analítica de ventas automática para negocios con TPV.',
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
    question: '¿Cuál es la sucursal que más vende?',
    sourceLabel: 'TPV',
    unitSingular: 'Ticket',
    unitPlural: 'Tickets',
    metricsLabels: { sales: 'Ventas de hoy', units: 'Tickets procesados', average: 'Ticket medio' },
    metricsShort: { sales: 'Ventas hoy', units: 'Tickets', average: 'Ticket medio' },
    activityTitle: 'Actividad reciente',
    activitySubtitle: 'Últimos tickets',
    itemsLabel: 'artículos',
    receivingMessage: 'Recibiendo ticket de TPV Gran Vía…',
    capturedMessage: 'Ticket capturado automáticamente',
    newTicket: { id: '0328', branch: 'Gran Vía', terminal: 'TPV 2', items: 3, amount: 38, time: 'ahora' },
    recentTickets: [
      { id: '0327', branch: 'Malasaña', terminal: 'TPV 1', items: 2, amount: 18.9, time: 'hace 1 min' },
      { id: '0326', branch: 'Chamberí', terminal: 'TPV 1', items: 5, amount: 42.1, time: 'hace 2 min' },
      { id: '0325', branch: 'Gran Vía', terminal: 'TPV 3', items: 2, amount: 27.4, time: 'hace 4 min' },
      { id: '0324', branch: 'Malasaña', terminal: 'TPV 2', items: 3, amount: 31.2, time: 'hace 5 min' },
    ],
    branches: [
      { name: 'Gran Vía', before: 3202, after: 3240, yesterday: 2746, status: 'online' },
      { name: 'Malasaña', before: 2946, after: 2946, yesterday: 2703, status: 'online' },
      { name: 'Chamberí', before: 2272, after: 2272, yesterday: 2367, status: 'slow' },
    ],
    totals: { before: { sales: 8420, units: 327 }, after: { sales: 8458, units: 328 } },
    deltas: { sales: 7.7, units: 5.1, average: 2.5 },
    hours: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h'],
    todayUntilNow: [310, 980, 1890, 3020, 4560, 5710, 7170],
    yesterdayCumulative: [290, 900, 1750, 2820, 4210, 5280, 6630, 7816],
    chartMax: 9000,
    branchesTitle: 'Sucursales',
  },
}

export default es
