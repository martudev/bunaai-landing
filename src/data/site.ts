/**
 * Fuente de verdad de todo lo que se repite en el sitio: dominio, nombre,
 * URLs de la app y datos de contacto. Cambiar un dato acá lo propaga a los
 * canonical, el sitemap, el schema y todos los CTAs.
 */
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
    linkedin: "https://www.linkedin.com/company/bunaai",
    instagram: null,
    x: null,
    youtube: null,
  },
} as const;

/** Link a nuestro WhatsApp con el primer mensaje ya escrito. */
export function whatsappLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Etiquetas de los CTAs, centralizadas para poder testear variantes.
 *
 * Por ahora no hay registro abierto: se entra con una demo, después creamos
 * la cuenta nosotros y el cliente activa el plan desde Configuración con
 * Mercado Pago. Por eso el CTA principal es la demo (`SITE.app.register` está comentado).
 */
export const CTA = {
  primary: { label: "Pedir una demo", href: "/demo" },
  secondary: {
    label: "Escribinos por WhatsApp",
    href: whatsappLink("Hola, tengo una consulta sobre BunaAI."),
  },
  login: { label: "Iniciar sesión", href: SITE.app.login },
} as const;
