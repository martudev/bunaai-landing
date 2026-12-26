/**
 * Textos de la home: la API de WhatsApp de Buna (autoservicio).
 * Planes salen de buna-api (src/data/api/plans.json): no copiar precios acá.
 */
import { BOT_ADDON, BOT_PUBLIC } from "./bot";
import plans from "./api/plans.json";
import customPlan from "./api/plan-custom.json";

export const API_PLANS = plans;
/** "A medida": sin precio, se consulta. */
export const API_CUSTOM_PLAN = customPlan;

export const API_NAV = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Precios", href: "/#precios" },
  { label: "Documentación", href: "https://docs.buna.ai" },
  { label: "Automatización", href: "/automatizacion" },
] as const;

export const API_HERO = {
  eyebrow: "Tech Provider de Meta",
  title: "La API de WhatsApp de tu negocio, lista hoy",
  subtitle:
    "Mandá y recibí mensajes desde tu sistema o desde Claude, con tu mismo número: sigue funcionando en la app del celular. Precio fijo en pesos, sin cobro por mensaje.",
  bullets: [
    "Tu número sigue en WhatsApp Business del celular",
    "Webhooks firmados, errores claros y documentación en español",
    "Sin servidores: lo operamos nosotros",
  ],
};

export const API_FEATURES = [
  {
    icon: "plug",
    title: "API REST",
    text: "Mensajes, botones, listas, archivos y plantillas con un POST. Idempotencia incluida para no mandar dos veces.",
  },
  {
    icon: "bell",
    title: "Webhooks",
    text: "Lo que te escriben y cada estado (entregado, leído, falló) llega a tu sistema, firmado y con reintentos.",
  },
  {
    icon: "sparkles",
    title: "MCP para Claude",
    text: "Conectá tu WhatsApp a Claude u otro asistente de IA: lee tus chats y manda mensajes con los permisos que le des.",
  },
  {
    icon: "message",
    title: "Bandeja de chats",
    text: "Mirá y contestá todas las conversaciones desde la web, aunque tu equipo no toque código.",
  },
] as const;

export const API_STEPS = [
  {
    title: "Creá tu cuenta",
    text: "Te registrás en un minuto con tu email. Arrancás gratis con el plan Inicial; si necesitás más, lo pagás con Mercado Pago. Sin contratos: cancelás cuando quieras.",
  },
  {
    title: "Conectá tu número",
    text: "Entrás con el Facebook del negocio y confirmás en el celular. El número sigue andando en la app WhatsApp Business.",
  },
  {
    title: "Mandá tu primer mensaje",
    text: "Creá una clave de API, configurá tu webhook y listo. Toda la guía está en docs.buna.ai.",
  },
] as const;

const BOT_FAQS = [
  {
    question: "¿Cuánto cuesta el bot y qué incluye?",
    answer: `$${BOT_ADDON.priceArs.toLocaleString("es-AR")} por mes, fijo, con ${BOT_ADDON.trialDays} días gratis. No cobramos por mensaje ni por uso. Incluye el bot, su base de datos, contestar en tu WhatsApp y en tu página web, y programarlo desde Claude. La inteligencia artificial va aparte, con tu propia clave de OpenAI o Anthropic, y también lo que cobra Meta: las plantillas y las respuestas desde la 1.001 del mes, incluidas las del bot.`,
  },
  {
    question: "¿Cuántos mensajes aguanta el bot?",
    answer: `Hasta ${BOT_ADDON.messagesPerMinute} mensajes por minuto. Alcanza de sobra para los momentos de más movimiento. Si entran más juntos, puede tardar un poco más en contestar.`,
  },
];

export const API_FAQS = [
  {
    question: "¿Puedo seguir usando WhatsApp Business en el celular?",
    answer:
      "Sí. Buna se conecta en modo coexistencia: el mismo número funciona en la app del celular y en la API a la vez. Lo que contestás desde el celular también aparece en Buna.",
  },
  {
    question: "¿Cuánto cuesta cada mensaje?",
    answer:
      "Buna no cobra por mensaje: el plan Inicial es gratis y los demás tienen un precio fijo por mes en pesos, cada uno con un tope de mensajes. Meta cobra aparte las plantillas y, pasadas las primeras 1.000 del mes, las respuestas; se lo pagás directo a Meta, con tu tarjeta. Lo que mandás desde la app del celular no se paga.",
  },
  {
    question: "¿Necesito servidores o saber programar?",
    answer:
      "No hace falta servidores: todo corre en Buna. Para usar la API necesitás a alguien que programe; si no, podés usar la bandeja de chats o conectar Claude por MCP y pedirle las cosas en castellano.",
  },
  {
    question: "¿Qué pasa si llego al tope de mensajes del mes?",
    answer:
      "Los envíos se frenan hasta el mes siguiente o hasta que subas de plan. En la app ves cuántos te quedan. Nunca te cobramos excedente. Lo que te escriben se sigue recibiendo.",
  },
  {
    question: "¿Puedo mandar difusiones o mensajes masivos?",
    answer:
      "Buna no tiene una función de difusiones. Pero si usás Claude con el MCP de Buna, le podés pedir que le mande una plantilla aprobada a los contactos que elijas: la manda de a uno, con las mismas reglas que cualquier envío (no le llega a quien pidió no recibir marketing y cuenta en tu plan). Solo a gente que aceptó recibir mensajes tuyos: el spam o las listas compradas hacen que Meta baje la calidad del número y lo puede bloquear.",
  },
  {
    question: "¿En qué se diferencia de Buna Automatización?",
    answer:
      "La API es para que tus sistemas o tu asistente de IA usen tu WhatsApp. Buna Automatización es el producto donde nosotros armamos y operamos agentes de IA que atienden y venden por vos.",
  },
  ...(BOT_PUBLIC ? BOT_FAQS : []),
  {
    question: "¿Puedo tener una página web?",
    answer:
      "Sí. Cada cuenta puede tener una landing en una dirección de Buna, como tu-negocio.enbuna.com, sin costo y en cualquier plan. La armás hablando con Claude y viene con tu WhatsApp y un formulario conectados. Con un plan pago podés usar tu propio dominio.",
  },
];

/** El ejemplo de código de la home (curl, igual que en docs.buna.ai/empezar). */
export const API_CODE_SAMPLE = `curl https://api.buna.ai/v1/messages \\
  -H "Authorization: Bearer $BUNA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "5491122334455",
    "type": "text",
    "text": { "body": "¡Hola Ana! Tu pedido ya salió 🚚" }
  }'`;
