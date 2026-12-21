/**
 * Fuente de verdad de todo lo que se repite en el sitio: dominio, nombre,
 * URLs de la app y datos de contacto. Cambiar un dato acá lo propaga a los
 * canonical, el sitemap, el schema y todos los CTAs.
 */
/**
 * Píxel de Meta (conjunto de datos del portfolio "Buna AI"). Es público: va en el
 * HTML de cualquier sitio con píxel. Vacío = no se carga. app-web usa el mismo
 * (src/lib/metaPixel.ts) para el "registro completo".
 */
export const META_PIXEL_ID = "1706359194397109";

export const SITE = {
  // Con www: en Vercel el dominio principal es www.buna.ai y buna.ai redirige
  // (307). Si canonical/og:image apuntan al que redirige, WhatsApp no arma la
  // vista previa del link.
  url: "https://www.buna.ai",
  name: "BunaAI",
  /** Se usa como sufijo de <title> en todas las páginas menos la home. */
  titleSuffix: "BunaAI",
  locale: "es_AR",
  lang: "es-AR",
  description:
    "BunaAI construye y opera las automatizaciones de tu negocio en WhatsApp. Le describís en una frase lo que necesitás y lo despliega: atención, ventas, carritos abandonados y seguimiento. Integrado con Tiendanube.",
  /** Imagen de Open Graph por defecto. 1200x630. */
  ogImage: "/og/default.png",
  email: "hola@buna.ai",
  /**
   * Titular del servicio, tal cual figura en la constancia de ARCA. Solo se
   * muestra en /terminos y /privacidad: Meta (verificación del negocio y App
   * Review de WhatsApp) cruza estos datos con la constancia.
   */
  legal: {
    name: "AMENGUAL MARTIN GUSTAVO",
    cuit: "20-41722685-1",
    address: "Piedras 1080, C1070, Ciudad Autónoma de Buenos Aires, Argentina",
  },
  /** Número de ventas, en formato internacional sin "+" para armar links de wa.me. */
  whatsapp: "5491127114052",
  app: {
    base: "https://app.buna.ai",
    // Registro público deshabilitado: la cuenta la crea el equipo (alta por admin).
    // register: "https://app.buna.ai/register",
    login: "https://app.buna.ai/login",
  },
  /** Dejar en null los que todavía no existan: no se renderiza el link. */
  social: {
    linkedin: null,
    instagram: "https://www.instagram.com/bunaai.arg/",
    x: null,
    youtube: null,
  },
} as const;

/**
 * Registro de la API de WhatsApp (app.buna.ai/registro). Abierto desde la
 * parte 10 del lanzamiento: va junto con API_SIGNUP_OPEN en buna-api y
 * SIGNUP_OPEN en app-web. En false, los CTAs de la home llevan a nuestro
 * WhatsApp para pedir acceso.
 */
export const API_SIGNUP_OPEN = true;

/** Link a nuestro WhatsApp con el primer mensaje ya escrito. */
export function whatsappLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Días de prueba de una cuenta nueva, sin tarjeta. Tiene que coincidir con el
 * default de `users.trial_ends_at` (buna-api/sql/2026-10-19_billing.sql).
 */
export const TRIAL_DAYS = 15;

/**
 * Etiquetas de los CTAs, centralizadas para poder testear variantes.
 *
 * El registro NO está abierto, a propósito: cada cuenta cuesta plata en
 * servidores. La prueba gratis se activa en una llamada, donde creamos la
 * cuenta nosotros. Por eso el CTA lleva a /demo y no a un registro
 * (`SITE.app.register` está comentado), y los textos tienen que decirlo.
 */
export const CTA = {
  primary: { label: `Probalo ${TRIAL_DAYS} días gratis`, href: "/demo" },
  secondary: {
    label: "Escribinos por WhatsApp",
    href: whatsappLink("Hola, tengo una consulta sobre BunaAI."),
  },
  login: { label: "Iniciar sesión", href: SITE.app.login },
} as const;

/** CTAs de la API de WhatsApp (la home). */
export const API_CTA = {
  primary: API_SIGNUP_OPEN
    ? { label: "Crear cuenta", href: `${SITE.app.base}/registro` }
    : { label: "Pedí acceso", href: whatsappLink("Hola, quiero acceso a la API de WhatsApp de Buna.") },
  docs: { label: "Ver la documentación", href: "https://docs.buna.ai" },
  login: CTA.login,
} as const;
