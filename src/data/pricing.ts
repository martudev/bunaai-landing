/**
 * Precios vigentes "por ahora": USD 35 / 89 / desde 249 por mes, con opción
 * anual. Se cobran en pesos con Mercado Pago, al dólar Buna del día de cada
 * cobro (buna-api: services/billing/pricing.ts y cronjobs/syncPlanAmounts.ts;
 * los USD de acá y los de buna-api tienen que coincidir).
 *
 * La landing muestra grande el precio en pesos con el dólar Buna de hoy: se
 * calcula en el build (BUNA_USD_RATE) y el navegador lo vuelve a pedir en cada
 * visita (UsdRateUpdater.astro), así no queda viejo entre deploys.
 *
 * Cada cliente corre sobre infraestructura propia (~USD 17-18/mes en Fly, calculado 2026-12-05 con los precios de iad):
 * el aislamiento es lo que evita que la falla de un cliente afecte a otro.
 * Starter a USD 35 deja ~USD 16 después de Fly y la comisión de Mercado Pago (46 %): es la puerta de entrada,
 * y Growth es donde está el margen.
 *
 * La IA no está incluida en ningún plan: se paga aparte, por uso, al costo
 * exacto del proveedor y sin margen, con crédito prepago en USD (se carga
 * pagando en pesos con Mercado Pago). Cada cliente puede poner además un
 * límite mensual propio, por separado para el agente de la web y para el bot.
 *
 * El schema de SoftwareApplication lee lowPrice/highPrice de acá, en USD (no
 * cambia con el dólar), así que cambiando los planes se actualiza también lo
 * que ve Google.
 */

import { CTA, whatsappLink } from "./site";
import {
  ANNUAL_MONTHS_PAID,
  USD_RATE_URL,
  annualTotalUsd,
  formatPrice,
  formatUsd,
  parseRate,
  toArs,
  type ArsMode,
} from "./usdRate";

/**
 * Pago anual: se pagan 10 meses y se usan 12 ("2 meses gratis").
 * Business no tiene precio anual publicado porque su precio final se arma
 * con cada cliente.
 */
export { ANNUAL_MONTHS_PAID, annualTotalUsd, formatPrice, formatUsd };

/**
 * Último recurso si en el build no responde buna-api ni dolarapi. El
 * navegador igual lo reemplaza por el dólar de hoy apenas carga la página.
 */
const FALLBACK_USD_RATE = 2140;

async function fetchRate(url: string, pick: (data: unknown) => number | null) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    return res.ok ? pick(await res.json()) : null;
  } catch {
    return null;
  }
}

/**
 * Dólar Buna al momento del build. Si buna-api no responde, el dólar tarjeta
 * de dolarapi (lo mismo de lo que parte buna-api, sin su colchón).
 */
export const BUNA_USD_RATE: number =
  (await fetchRate(USD_RATE_URL, parseRate)) ??
  (await fetchRate("https://dolarapi.com/v1/dolares/tarjeta", (d) =>
    parseRate({ rate: (d as { venta?: unknown } | null)?.venta }),
  )) ??
  FALLBACK_USD_RATE;

/** Código ISO para el schema de Google: los planes están en USD. */
export const CURRENCY = "USD";

/** Pesos de hoy (dólar del build) de un precio mensual en USD. */
export function ars(usdPerMonth: number, mode: ArsMode = "monthly") {
  return toArs(usdPerMonth, BUNA_USD_RATE, mode);
}

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    priceUsd: 35,
    priceFrom: false,
    tagline: "Para validar el primer caso de uso",
    description:
      "Un negocio que quiere dejar de responder a mano las mismas diez preguntas.",
    features: [
      "Agente de IA que arma y cambia tu bot",
      "Conexión con Claude (MCP)",
      "1 número de WhatsApp",
      "Integración con Tiendanube",
      "Recuperación de carritos abandonados",
      "Automatizaciones ilimitadas",
      "Difusiones a hasta 1.000 contactos por mes",
      "Estado de tus servidores en vivo",
      "IA al costo exacto, sin margen",
      "Historial de cambios y vuelta atrás en un click",
      "Métricas a medida",
      "Soporte por email y WhatsApp",
    ],
    featured: false,
  },
  {
    id: "growth",
    name: "Growth",
    priceUsd: 89,
    priceFrom: false,
    tagline: "Para vender más con los clientes que ya tenés",
    description:
      "Difusiones a tus clientes, tu equipo trabajando en el mismo panel y avisos cuando algo importa.",
    // Ordenadas por lo que mueve a pasarse desde Starter: primero lo que
    // genera ventas (difusiones sin tope), después el equipo; las funciones técnicas
    // de publicación van al final. La IA no está acá: se paga por uso en
    // todos los planes.
    features: [
      "Todo lo de Starter",
      "Difusiones sin límite de contactos",
      "Derivar chats a una persona de tu equipo",
      "Hasta 5 usuarios para tu equipo, con permisos",
      "Alertas por WhatsApp, email y Slack",
      "Sugerencias: lo que tu bot no supo resolver, con la solución",
      "Soporte prioritario",
      "Cambios programados con fecha y hora",
      "Aviso automático si un cambio publicado no responde bien",
    ],
    featured: true,
  },
  {
    // `priceFrom` muestra "Desde" antes del monto: Business se arma según la
    // operación de cada cliente, así que el monto es el piso y no el precio final.
    id: "business",
    name: "Business",
    priceUsd: 249,
    priceFrom: true,
    tagline: "Para operaciones con volumen, equipo o sistemas propios",
    description:
      "Varios canales, varios usuarios y procesos particulares. Definimos el alcance y el precio final con vos.",
    features: [
      "Todo lo de Growth",
      "Varios números y canales",
      "Usuarios ilimitados para tu equipo, con permisos",
      "Conexión con tus propios sistemas (ERP, CRM)",
      "Implementación a medida de tus procesos",
      "Canal directo de soporte",
    ],
    featured: false,
  },
] as const;

/**
 * Planes que no arrancan con la llamada de prueba sino con una charla por WhatsApp:
 * Business se arma según la operación de cada cliente y hoy los varios
 * números se configuran con nosotros. El resto va a la prueba gratis (`CTA.primary`).
 */
const SALES_PLANS: readonly string[] = ["business"];

/** El CTA de cada plan. El mensaje ya viene escrito con el nombre del plan. */
export function planCta(plan: (typeof PLANS)[number]) {
  if (!SALES_PLANS.includes(plan.id)) return CTA.primary;
  return {
    label: "Hablemos",
    href: whatsappLink(`Hola, quiero saber más del plan ${plan.name} de BunaAI.`),
  };
}

/**
 * Tabla comparativa de /precios.
 *
 * Es el detalle de las listas de `PLANS.features` de arriba: las tarjetas
 * resumen ("Todo lo de Starter"), la tabla muestra cada fila completa. Si se
 * agrega, saca o mueve una feature de plan, hay que tocar los dos lugares.
 *
 * Cada valor va en el orden de PLANS (starter, growth, business):
 *  - `true`: incluido · `false`: no incluido · string: el valor concreto.
 */
type ComparisonValue = boolean | string;
type Values = [ComparisonValue, ComparisonValue, ComparisonValue];

export const PLAN_COMPARISON: {
  group: string;
  rows: { feature: string; values: Values }[];
}[] = [
  {
    group: "Infraestructura e IA",
    rows: [
      { feature: "Servidores y base de datos dedicados", values: [true, true, true] },
      { feature: "Consumo de IA", values: ["Al costo exacto", "Al costo exacto", "Al costo exacto"] },
      { feature: "Agente de IA que arma y cambia tu bot", values: [true, true, true] },
      { feature: "Límite de gasto de IA configurable", values: [true, true, true] },
      { feature: "Estado de tus servidores en vivo", values: [true, true, true] },
    ],
  },
  {
    group: "Canales e integraciones",
    rows: [
      { feature: "Números de WhatsApp", values: ["1", "1", "Varios"] },
      { feature: "Integración con Tiendanube", values: [true, true, true] },
      { feature: "Conexión con Claude (MCP)", values: [true, true, true] },
      { feature: "Alertas por WhatsApp, email y Slack", values: [false, true, true] },
      { feature: "Conexión con tus propios sistemas (ERP, CRM)", values: [false, false, true] },
    ],
  },
  {
    group: "Automatizaciones",
    rows: [
      { feature: "Automatizaciones", values: ["Ilimitadas", "Ilimitadas", "Ilimitadas"] },
      { feature: "Recuperación de carritos abandonados", values: [true, true, true] },
      { feature: "Difusiones segmentadas", values: ["Hasta 1.000 contactos por mes", "Sin límite de contactos", "Sin límite de contactos"] },
      { feature: "Derivar chats a una persona de tu equipo", values: [false, true, true] },
    ],
  },
  {
    group: "Publicación y control de cambios",
    rows: [
      { feature: "Historial de cambios y vuelta atrás en un click", values: [true, true, true] },
      { feature: "Aviso automático si un cambio publicado no responde bien", values: [false, true, true] },
      { feature: "Cambios programados con fecha y hora", values: [false, true, true] },
      { feature: "Sugerencias: lo que tu bot no supo resolver, con la solución", values: [false, true, true] },
    ],
  },
  {
    group: "Equipo y soporte",
    rows: [
      { feature: "Usuarios para tu equipo, con permisos", values: [false, "Hasta 5", "Ilimitados"] },
      { feature: "Implementación inicial, en una llamada", values: ["Sin costo", "Sin costo", "Sin costo"] },
      { feature: "Implementación a medida de tus procesos", values: [false, false, true] },
      { feature: "Soporte", values: ["Email y WhatsApp", "Prioritario", "Canal directo"] },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: "¿Puedo probarlo antes de pagar?",
    answer:
      "Sí: tenés 15 días gratis, sin poner una tarjeta y con crédito de IA de regalo para usarlo de verdad. La prueba la activamos juntos en una llamada de media hora, donde armamos tu primera automatización con tus casos reales. Si te sirve, activás el plan desde Configuración, con Mercado Pago. Si no, no pagás nada: cuando termina la prueba, tu cuenta se pausa.",
  },
  {
    question: "¿Cobran la implementación?",
    answer:
      "No. En la llamada de media hora armamos juntos tu primera automatización y la dejamos andando, sin costo. Después la cambiás vos cuando quieras, pidiéndoselo al agente. Si necesitás algo a medida, como conectar un sistema propio, va con el plan Business: definimos el alcance y el precio con vos antes de empezar.",
  },
  {
    question: "¿Cómo se paga?",
    answer:
      "En pesos, con Mercado Pago: tarjeta de crédito, débito o dinero en cuenta. El plan se cobra solo todos los meses (o una vez al año si elegís el pago anual), y podés cancelarlo cuando quieras.",
  },
  {
    question: "¿Por qué los precios están en dólares?",
    answer:
      "Porque lo que nos cuesta darte el servicio (servidores e IA) lo pagamos en dólares. El plan está en USD y cada cobro se hace en pesos, pasado al dólar Buna del día en que se cobra, que se calcula sobre el dólar tarjeta (el oficial más los impuestos de pagar en dólares con tarjeta, que es como pagamos los servidores y la IA). El monto en pesos que ves en esta página es con el dólar Buna de hoy; en tu panel, en Facturación, ves el dólar y el monto de cada cobro.",
  },
  {
    question: "¿Cómo se cobra la IA?",
    answer:
      "Aparte del plan, por lo que uses, y al costo exacto que nos cobra el proveedor de IA: no le sumamos margen. Funciona con crédito prepago: cargás dólares desde tu panel (desde USD 10), pagás en pesos con Mercado Pago al dólar Buna del día, y la IA se descuenta de ese saldo a medida que el bot y el agente la usan. La comisión de Mercado Pago se suma al pago y la ves antes de pagar. Si el crédito se termina, la IA se frena hasta que cargues más; te avisamos por email cuando queda poco. Además podés poner un límite mensual propio para el agente y para el bot. En el panel ves tu saldo y cuánto llevás gastado en tiempo real.",
  },
  {
    question: "¿Hay descuento si pago por año?",
    // Los montos salen de PLANS para que no queden desfasados si cambia un precio.
    answer: `Sí: con el pago anual pagás ${ANNUAL_MONTHS_PAID} meses y usás 12, o sea 2 meses gratis. Starter queda en ${formatUsd(annualTotalUsd(PLANS[0].priceUsd))} por año y Growth en ${formatUsd(annualTotalUsd(PLANS[1].priceUsd))} por año, que se pagan en pesos al dólar Buna del día del cobro. Para Business el precio anual lo armamos con vos.`,
  },
  {
    question: "¿Puedo cambiar de plan o darme de baja?",
    answer:
      "Sí, cuando quieras. Entre Starter y Growth lo cambiás desde el panel; para pasar a Business escribinos y lo armamos con vos. Si bajás de plan mantenés tus automatizaciones y tu historial de versiones; solo cambian los límites.",
  },
  {
    question: "¿El precio incluye la infraestructura?",
    answer:
      "Sí, y no es compartida: cada cliente tiene servidores y base de datos exclusivos para su cuenta, así que la falla o el pico de otro negocio no te afecta. Servidores, almacenamiento, monitoreo y actualizaciones están incluidos.",
  },
] as const;
