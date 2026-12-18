/**
 * Todo el copy de la home en un solo archivo.
 *
 * Está separado de los componentes a propósito: el contenido es lo que se
 * itera cuando se hace SEO (títulos, preguntas, ejemplos), y no debería haber
 * que tocar markup para cambiar una frase.
 */

export const NAV = [
  { label: "Cómo funciona", href: "/automatizacion#como-funciona" },
  { label: "Ejemplos", href: "/automatizacion#casos" },
  { label: "Integraciones", href: "/automatizacion#integraciones" },
  { label: "Precios", href: "/precios" },
] as const;

export const HERO = {
  title: "Automatizá tu negocio en WhatsApp describiéndolo en una frase",
  subtitle:
    "Escribile a BunaAI lo que necesitás, como se lo pedirías a alguien de tu equipo, y la automatización queda funcionando en tu WhatsApp. No tenés que configurar nada técnico.",
  bullets: [
    "Se integra con Tiendanube en tiempo real",
    "Cada cambio queda versionado y se puede revertir",
  ],
  tryAgent: "Probá nuestro agente en WhatsApp",
  note: "Te lo dejamos andando en una llamada de media hora, con tus casos reales. Sin tarjeta y sin costo de implementación: si no te sirve, no pagás nada.",
} as const;

/**
 * El demo del hero. Se renderiza como HTML plano, no como video ni imagen:
 * pesa nada, es texto indexable y no mueve el layout al cargar.
 */
export const HERO_DEMO = {
  prompt:
    "Cuando alguien abandone un carrito de más de $100.000, escribile por WhatsApp a las 2 horas. Si contesta que le parece caro, ofrecele envío gratis. Si sigue sin comprar, avisame por Slack.",
  steps: [
    "Creé el trigger de carrito abandonado sobre Tiendanube",
    "Filtré por total mayor a $100.000 y esperé 2 horas",
    "Escribí el mensaje de WhatsApp y la respuesta con envío gratis",
    "Conecté la alerta de Slack a tu canal #ventas",
  ],
  reply: "Guardado como versión 12. Publicala ahora o programala con fecha y hora desde Versiones.",
  whatsapp: {
    business: "Hola Sofi 👋 Vi que dejaste la campera en el carrito.",
    customer: "Sí, me gustó pero me pareció cara con el envío",
    businessReply:
      "Te entiendo. Te dejo el envío sin cargo si lo cerrás hoy 🙌 Te paso el link.",
  },
} as const;

/**
 * Los dolores, contados como los vive el dueño del negocio y no como features.
 * Va justo después del hero: el que se reconoce en alguno sigue bajando.
 * Cada uno trae una charla de ejemplo (ilustrativa, no de un cliente real) que
 * muestra el problema en el mismo formato que el visitante ya conoce.
 * `from`: "customer" = el cliente del negocio (izquierda), "business" = el
 * negocio (derecha, verde), "system" = un aviso de la tienda.
 */
export const PROBLEMS = {
  eyebrow: "El problema",
  title: "¿Cuál de estos te pasa?",
  subtitle: "Tu negocio creció. La forma de atender por WhatsApp, no.",
  items: [
    {
      title: "Las mismas diez preguntas",
      body: "Talles, envíos, stock, factura. Te pasás el día respondiendo lo mismo a mano, y mientras tanto no vendés.",
      chatLabel: "WhatsApp del negocio",
      chat: [
        { from: "customer", text: "¿Tienen el talle M?" },
        { from: "customer", text: "¿Cuánto sale el envío a Córdoba?" },
        { from: "customer", text: "¿Hacen factura A?" },
      ],
      footnote: "+37 chats sin responder",
    },
    {
      title: "Las 23:40 y nadie contesta",
      body: "Tus clientes escriben cuando pueden: de noche, el domingo, en el feriado. Si nadie responde, compran en otro lado.",
      chatLabel: "Domingo, 23:41",
      chat: [
        { from: "customer", text: "¿Me lo reservás? Lo quiero para mañana" },
        { from: "business", text: "¡Hola! Sí, te lo separo 🙌" },
        { from: "customer", text: "Gracias, ya lo compré en otro lado" },
      ],
      footnote: "La respuesta llegó el lunes a las 10:12",
    },
    {
      title: "Ventas que se pierden en el chat",
      body: "El carrito que nadie siguió, el comprobante que quedó perdido entre audios, el cliente que esperaba una confirmación.",
      chatLabel: "Tiendanube y WhatsApp",
      chat: [
        { from: "system", text: "Carrito abandonado · $148.900" },
        { from: "customer", text: "Te mandé el comprobante ayer, ¿me confirmás el envío?" },
      ],
      footnote: "Nadie le escribió. Nadie lo vio.",
    },
  ],
  closing: "Si alguno te suena, eso es lo que BunaAI resuelve por vos.",
} as const;

/**
 * El contraste con el status quo. Es la sección que explica por qué BunaAI no es
 * "otro chatbot": el eje no es la IA, es quién decide qué se puede cambiar.
 */
export const CONTRAST = {
  title: "Las otras plataformas te hacen configurar la suya. BunaAI construye la tuya.",
  subtitle:
    "La diferencia no es que tenga IA. Es que no estás limitado a las opciones que alguien decidió ponerte en un panel.",
  before: {
    label: "Como se hace hoy",
    items: [
      "Armás el flujo nodo por nodo y cada excepción es una rama nueva",
      "Solo podés cambiar lo que el producto decidió que se puede cambiar",
      "Para una métrica que no viene, exportás a una planilla",
      "Si algo rompe un domingo, no hay versión anterior a la que volver",
      "Cada ajuste pasa por un dev, una agencia o un ticket de soporte",
    ],
  },
  after: {
    label: "Como se hace con BunaAI",
    items: [
      "Lo describís en una frase y BunaAI escribe la lógica que hace falta",
      "Cambiás cualquier comportamiento hablando, incluso los que nadie previó",
      "Pedís la métrica y aparece en tu dashboard",
      "Cada cambio es una versión: volvés atrás en un click",
      "Lo ajustás vos, el mismo día, sin esperar a nadie",
    ],
  },
} as const;

export const STEPS = [
  {
    title: "Se lo contás",
    body: "Le escribís qué querés que pase, igual que se lo explicarías a alguien de tu equipo. No hay sintaxis que aprender ni nodos que conectar.",
  },
  {
    title: "BunaAI lo construye",
    body: "Interpreta la intención, escribe la lógica, la conecta con tus herramientas y te muestra exactamente qué va a hacer antes de tocar nada.",
  },
  {
    title: "Lo publicás",
    body: "Lo publicás al instante o lo programás con fecha y hora. Con el plan Growth, BunaAI prueba cada cambio apenas queda publicado y te avisa si algo no responde como debería.",
  },
  {
    title: "Corre y se mide",
    body: "Queda ejecutándose sobre infraestructura administrada. Ves conversaciones, resultados y costos, y podés chatear con tu agente desde el panel. Si algo no funciona, volvés a la versión anterior.",
  },
] as const;

/**
 * Los casos de uso van escritos como prompts literales porque son, a la vez,
 * la mejor demo del producto y la mejor fuente de long tail: cada tarjeta es
 * una búsqueda real de alguien con ese problema.
 */
export const USE_CASES = [
  {
    tag: "Ventas",
    prompt:
      "Cuando alguien abandone un carrito de más de $100.000, escribile a las 2 horas y si dice que es caro, ofrecele envío gratis.",
    result: "Recuperación de carritos abandonados por WhatsApp",
  },
  {
    tag: "Leads",
    prompt:
      "Si alguien pregunta por precios mayoristas, pedile CUIT y rubro, y mandame el resumen por Slack.",
    result: "Calificación y seguimiento de leads mayoristas",
  },
  {
    tag: "Cobranzas",
    prompt:
      "Cuando manden un comprobante de transferencia, verificá el monto contra el pedido y confirmá el envío.",
    result: "Seguimiento de pagos por transferencia",
  },
  {
    tag: "Atención",
    prompt:
      "Respondé consultas de envíos, talles, cambios y stock consultando Tiendanube en tiempo real.",
    result: "Atención al cliente 24/7 con datos reales",
  },
  {
    tag: "Campañas",
    prompt:
      "Mandale a los que compraron hace más de 90 días y no volvieron un 15% off, de a 200 por hora.",
    result: "Difusiones segmentadas con control de ritmo",
  },
  {
    tag: "Datos",
    prompt:
      "Creame una métrica que mida cuántas conversaciones terminan en compra después de preguntar por envíos.",
    result: "Métricas a medida, creadas hablando",
  },
  {
    tag: "Equipo",
    prompt:
      "Si el cliente se enoja o pide hablar con una persona, pasame la conversación y frená al agente.",
    result: "Derivación a un humano cuando hace falta",
  },
  {
    tag: "Reglas",
    prompt:
      "A partir del lunes a las 9, los pedidos de más de $200.000 llevan otro seguimiento.",
    result: "Reglas con fecha de inicio",
  },
] as const;

/**
 * La capa que BunaAI se come por el cliente. Es el argumento contra "esto lo
 * hago con ChatGPT": el modelo es la parte fácil, todo esto es lo difícil.
 */
export const PLATFORM = [
  {
    title: "Historial de cambios",
    body: "Cada cambio queda guardado en un historial. Programás cuándo se activa y volvés a la anterior en un click si algo sale mal.",
  },
  {
    title: "Infraestructura dedicada",
    body: "Tu agente corre en servidores y base de datos exclusivos para tu cuenta, sin compartir recursos con otros clientes: el pico o la falla de otro negocio no te afecta. Y la administramos nosotros.",
  },
  {
    title: "Todo a la vista",
    body: "Conversaciones, registro de actividad, métricas y el gasto de IA en dólares. Sabés qué hizo el agente y cuánto costó.",
  },
  {
    title: "Aviso si algo falla",
    body: "En el plan Growth, cada vez que publicás un cambio BunaAI lo prueba ya en funcionamiento y te avisa si algo no responde como debería. Y en Sugerencias te muestra lo que tu bot no supo resolver, ordenado por importancia, con la solución para aplicarla en un click.",
  },
  {
    title: "Alertas donde mirás",
    body: "Un lead grande, un reclamo o una caída te llegan por WhatsApp, email o Slack en el momento, sin entrar al panel.",
  },
  {
    title: "Confirmación antes de actuar",
    body: "Las acciones que tocan tu tienda o tus clientes te piden aprobación explícita. Nada irreversible pasa solo.",
  },
] as const;

export const INTEGRATIONS = {
  // `logo` viaja junto al nombre y no en un array aparte: si estuviera
  // separado, reordenar esta lista dejaría cada tarjeta con el logo de otra.
  live: [
    {
      name: "WhatsApp",
      logo: "whatsapp",
      body: "Con la API oficial de Meta seguís usando la app WhatsApp Business en tu celular, o lo conectás escaneando un QR. El agente lee, responde y manda difusiones.",
    },
    {
      name: "Telegram",
      logo: "telegram",
      body: "Otro canal para tu agente: atiende las conversaciones que te llegan por Telegram, además de WhatsApp.",
    },
    {
      name: "Tiendanube",
      logo: "tiendanube",
      body: "Consulta productos, stock, pedidos y clientes en tiempo real, y puede modificarlos con tu confirmación.",
    },
    {
      name: "Slack",
      logo: "slack",
      body: "Alertas y avisos en el canal que elijas, con el contexto de la conversación.",
    },
  ],
  /**
   * La integración a medida. No va como una cuarta tarjeta junto a las otras
   * porque no es lo mismo: WhatsApp y Tiendanube se conectan solos desde el
   * panel, y esto arranca con una conversación. Mezclarlas prometería un
   * autoservicio que no existe.
   *
   * "API y webhooks" salió de la lista de "En camino" al escribirse esto: si
   * conectamos sistemas propios hoy, no puede figurar como pendiente.
   */
  custom: {
    title: "¿Tu negocio corre sobre un sistema propio?",
    body: "Un ERP a medida, un CRM interno, la base de datos que armó tu equipo. Si expone una API o webhooks, el agente puede consultarlo y operarlo igual que a Tiendanube: leer un stock, crear un pedido, actualizar un estado.",
    note: "Si tu sistema no tiene API, contanos igual. Casi siempre hay una forma de llegar.",
    examples: ["API REST", "Webhooks", "Bases de datos", "ERP y CRM internos"],
    cta: { label: "Contanos qué usás", href: "/demo" },
  },
  soon: ["Instagram", "Facebook", "Chat web", "Shopify"],
} as const;

/**
 * Comparativa. Se nombran categorías y no solo marcas para que la sección
 * siga siendo cierta cuando cambie el competidor de turno.
 */
export const COMPARISON = {
  columns: ["BunaAI", "Chatbots configurables", "n8n / Make / Zapier", "Agencia a medida"],
  rows: [
    {
      feature: "Cómo creás una automatización",
      values: [
        "La describís en una frase",
        "Armás el flujo en un panel",
        "Conectás nodos y mapeás campos",
        "Pedís presupuesto y esperás",
      ],
    },
    {
      feature: "Cambiar algo que no estaba previsto",
      values: ["Se lo pedís", "No se puede", "Rehacés el flujo", "Otro presupuesto"],
    },
    {
      feature: "Tiempo hasta el primer cambio en vivo",
      values: ["Minutos", "Horas", "Horas o días", "Semanas"],
    },
    {
      feature: "Historial de cambios y vuelta atrás",
      values: ["Incluido", "Casi nunca", "Manual", "Depende del proveedor"],
    },
    {
      feature: "Infraestructura",
      values: ["Dedicada y administrada", "Compartida entre clientes", "La ponés vos", "La ponés vos"],
    },
    {
      feature: "Métricas nuevas",
      values: ["Las pedís hablando", "Las que vengan", "Las armás aparte", "Se cotizan"],
    },
  ],
} as const;

/**
 * Cómo se conecta WhatsApp. La API oficial es la recomendada; el QR existe para
 * usos puntuales y la sección dice sin vueltas lo que implica, para que nadie
 * lo elija sin saberlo.
 */
export const WHATSAPP_CONNECTION = {
  eyebrow: "Conexión con WhatsApp",
  title: "Somos Tech Provider de Meta",
  subtitle:
    "Meta nos verificó como proveedor tecnológico de la plataforma de WhatsApp Business. Eso quiere decir que conectamos tu número a la API oficial directamente con Meta, sin intermediarios y con las mismas reglas que usan las grandes marcas.",
  official: {
    badge: "Recomendado",
    title: "API oficial de WhatsApp",
    body: "Confirmás tu número en una ventana de Meta y listo. Es la forma pensada para que un negocio atienda y venda por WhatsApp todos los días.",
    points: [
      "Seguís usando la app WhatsApp Business en tu celular, con tus chats de siempre. Lo que respondas vos, el agente lo ve.",
      "Es el canal que Meta habilita para automatizar: no corrés el riesgo de bloqueo que trae una conexión no oficial.",
      "Plantillas aprobadas por Meta para escribirle a un cliente después de las 24 horas, para recordatorios, carritos abandonados o difusiones.",
      "Meta le cobra directamente a tu cuenta solo los mensajes que inicia tu negocio. Responder a quien te escribe no tiene ese costo.",
    ],
    fit: "Ideal para atención al cliente, ventas y cualquier volumen.",
  },
  qr: {
    badge: "Para usos puntuales",
    title: "Código QR, como WhatsApp Web",
    body: "Escaneás un QR desde tu celular y BunaAI queda como un dispositivo vinculado más. Funciona con WhatsApp personal o Business, pero no es una conexión oficial de Meta.",
    points: [
      "Si WhatsApp detecta muchos mensajes automáticos o a gente que no te escribió primero, puede restringir o bloquear el número. Por eso no lo recomendamos para difusiones ni campañas.",
      "La sesión depende de tu celular: si pasa muchos días sin conexión o WhatsApp cierra los dispositivos vinculados, hay que volver a escanear el QR.",
      "No hay plantillas: pasadas las 24 horas no hay una vía oficial para retomar la conversación.",
    ],
    fit: "No tiene costo de Meta por mensaje. Sirve para probar, para poco volumen o para tareas internas, como leer un grupo de tu equipo.",
  },
  note: "Si usás WhatsApp Business, podés empezar con QR y pasarte a la API oficial cuando quieras, con el mismo número.",
} as const;

/**
 * Conexión con Claude (el MCP de BunaAI: docs/mcp-oauth-fase3.md). Está en todos
 * los planes. Ojo con lo que se promete: los cambios que se piden desde Claude
 * no gastan crédito de IA de BunaAI, pero las pruebas automáticas y el bot sí.
 */
export const CLAUDE_CONNECTION = {
  eyebrow: "Nuevo · Conexión con Claude",
  title: "¿Ya usás Claude? Manejá BunaAI desde ahí",
  subtitle:
    "Con nuestro MCP, el conector que une las dos cosas, le pedís a Claude los cambios de tu bot en el mismo chat que ya usás todos los días.",
  points: [
    "Claude trabaja sobre un borrador: lo que ya está funcionando no se toca.",
    "Cuando te gusta, queda guardado como una versión nueva y la publicás vos.",
    "Los cambios que pedís por ahí usan tu cuenta de Claude, no tu crédito de IA de BunaAI. Solo las pruebas automáticas lo usan.",
    "Se conecta iniciando sesión en BunaAI, sin copiar claves.",
  ],
  badge: "Disponible en todos los planes",
  chat: {
    label: "Claude, conectado a BunaAI",
    user: "Agregale a mi bot que los jueves hay 20% off pagando por transferencia.",
    steps: ["Leí cómo responde hoy tu bot", "Agregué la promo de los jueves", "Lo guardé como versión 13"],
    reply: "Listo. Cuando quieras, publicala desde Versiones en tu panel.",
  },
} as const;

export const FAQS = [
  {
    question: "¿Necesito saber programar para usar BunaAI?",
    answer:
      "No. Le describís en castellano qué querés que haga tu negocio y BunaAI escribe la lógica, la conecta con tus herramientas y la deja corriendo. Si sabés explicarle una tarea a alguien de tu equipo, sabés usar BunaAI.",
  },
  {
    question: "¿Cómo conecto mi WhatsApp?",
    answer:
      "Desde Integraciones en el panel elegís cómo. Con la API oficial de Meta, si usás la app WhatsApp Business: confirmás tu número en una ventana de Meta y seguís usando la app en tu celular, con tus chats de siempre. O escaneás un código QR, igual que WhatsApp Web. Las dos opciones tardan unos minutos y usan el número que ya tenés con tus clientes.",
  },
  {
    question: "¿BunaAI usa la API oficial de WhatsApp?",
    answer:
      "Sí. BunaAI es Tech Provider de Meta: tu número se conecta a la API oficial de WhatsApp Business a través de Meta, sin intermediarios. Seguís respondiendo desde la app WhatsApp Business cuando quieras y el agente ve esas respuestas. Los mensajes que inicia tu negocio fuera de las 24 horas (plantillas) los cobra Meta directamente a tu cuenta.",
  },
  {
    question: "¿Funciona con Tiendanube?",
    answer:
      "Sí. Conectando tu tienda, el agente consulta productos, stock, precios, pedidos y clientes en tiempo real, así responde con datos reales en lugar de respuestas genéricas. También puede modificar datos de la tienda, siempre pidiéndote confirmación antes.",
  },
  {
    question: "¿En qué se diferencia de un chatbot común o de ManyChat?",
    answer:
      "Un chatbot configurable te deja cambiar lo que su panel previó: mensajes, horarios, algunas reglas. Con BunaAI cambiás cualquier comportamiento describiéndolo, incluso cosas que nadie anticipó, y cada cambio queda versionado y se puede revertir. No estás configurando nuestro producto: estás construyendo el tuyo.",
  },
  {
    question: "¿Puedo usar BunaAI desde Claude?",
    answer:
      "Sí, en cualquier plan. BunaAI tiene un MCP, un conector para usar tu cuenta desde Claude (claude.ai, Claude Desktop o Claude Code). Lo agregás desde Claude, iniciás sesión en BunaAI y le pedís los cambios ahí. Claude trabaja sobre un borrador y guarda una versión nueva, que publicás vos desde el panel. Esos cambios usan tu cuenta de Claude y no tu crédito de IA de BunaAI, salvo las pruebas automáticas. Es una opción más: el agente del panel sigue estando.",
  },
  {
    question: "¿Qué pasa si el agente responde algo que no quiero?",
    answer:
      "Varias cosas. Podés chatear con tu agente desde el panel para ver cómo responde. Con el plan Growth, cada vez que publicás un cambio BunaAI lo prueba ya en funcionamiento y te avisa si algo no responde como debería. Las acciones que tocan tu tienda o tus clientes piden tu confirmación explícita. Y si algo igual sale mal, volvés a la versión anterior en un click, sin perder el resto de lo que construiste.",
  },
  {
    question: "¿Cómo sé qué le falta a mi bot?",
    answer:
      "Con el plan Growth tenés la sección Sugerencias. BunaAI revisa lo que tu bot no supo resolver, como alguien que escribe desde un anuncio que el bot no conoce, te explica qué pasó, cuántas veces y por qué importa, y te propone la solución. La aplicás en un click o se la pedís al agente.",
  },
  {
    question: "¿Puedo hacer que me pase la conversación a mí?",
    answer:
      "Sí. Le decís en qué situaciones tiene que frenar y derivarte: un cliente enojado, un pedido grande, alguien que pide hablar con una persona, o la condición que se te ocurra. El agente se detiene y te avisa.",
  },
  {
    question: "¿Cuánto tarda en estar funcionando?",
    answer:
      "Conectar WhatsApp y Tiendanube lleva unos minutos. La primera automatización útil, como responder preguntas frecuentes con datos de tu tienda, suele quedar andando el mismo día.",
  },
  {
    question: "¿Qué pasa con los datos de mis clientes?",
    answer:
      "Cada cuenta corre en su propia infraestructura, con servidores, base de datos y credenciales exclusivos para tu cuenta: no compartís nada con otros clientes. Las conversaciones se usan para que tu agente responda mejor en tu cuenta, no para entrenar modelos de terceros.",
  },
] as const;

/**
 * "Probalo en nuestro WhatsApp". Nuestro número lo atiende un agente hecho con
 * BunaAI: en vez de pedir que nos crean, invitamos a probarlo. La charla de
 * ejemplo es desde el lado de quien nos escribe (sus mensajes a la derecha).
 */
export const TRY_WHATSAPP = {
  eyebrow: "Probalo en vivo",
  title: "No vendemos humo: probá BunaAI en nuestro WhatsApp",
  subtitle:
    "Nuestro WhatsApp lo atiende un agente hecho con BunaAI. Lo que te ofrecemos lo usamos nosotros todos los días, así que la mejor forma de conocerlo es hablarle.",
  ideas: [
    "Preguntale por planes y precios",
    "Contale qué hace tu negocio y qué te gustaría automatizar",
    "Fijate cómo responde, igual que le respondería a tus clientes",
  ],
  cta: "Escribirle a nuestro agente",
  message: "Hola, quiero probar el agente de BunaAI.",
  chat: {
    visitor: "Hola, ¿esto lo responde una persona?",
    agent:
      "¡Hola! Te responde un agente hecho con BunaAI 🙂 El mismo tipo de agente que podés tener en tu negocio. ¿Qué te gustaría automatizar?",
    visitorReply: "Responder consultas de stock y precios",
  },
} as const;

export const FINAL_CTA = {
  title: "Contale a BunaAI qué necesitás que haga tu negocio",
  subtitle:
    "En una llamada de media hora armamos juntos tu primera automatización y te activamos 15 días gratis. Sin tarjeta y sin costo de implementación.",
} as const;
