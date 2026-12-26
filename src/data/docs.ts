/**
 * Documentación pública de la API de WhatsApp (docs.buna.ai).
 *
 * Las páginas viven en src/pages/docs/* y se sirven en www.buna.ai/docs/*;
 * en Vercel, docs.buna.ai/<página> se reescribe a /docs/<página> y
 * www.buna.ai/docs/* redirige a docs.buna.ai (vercel.json). Por eso los links
 * entre páginas de la doc son relativos ("webhooks", no "/docs/webhooks"):
 * funcionan igual en los dos dominios.
 *
 * Errores, eventos, planes y openapi.json salen de buna-api
 * (`npx tsx scripts/export-docs.ts` en services/buna-api): no editarlos a mano.
 */
export const DOCS_URL = "https://docs.buna.ai";
export const API_URL = "https://api.buna.ai/v1";
export const MCP_URL = "https://api.buna.ai/v1/mcp";
export const APP_API_PAGE = "https://app.buna.ai/whatsapp/api";

export const DOCS_NAV: { title: string; pages: { slug: string; title: string }[] }[] = [
  {
    title: "Primeros pasos",
    pages: [
      { slug: "empezar", title: "Empezar" },
      { slug: "autenticacion", title: "Autenticación" },
      { slug: "coexistencia", title: "Tu número y la app" },
    ],
  },
  {
    title: "Guías",
    pages: [
      { slug: "mensajes", title: "Mensajes, 24 h y plantillas" },
      { slug: "webhooks", title: "Webhooks" },
      { slug: "mcp", title: "MCP (Claude y otros)" },
      { slug: "limites", title: "Límites y planes" },
      { slug: "costos-de-meta", title: "Costos de Meta" },
    ],
  },
  {
    title: "Bot y landing",
    pages: [
      { slug: "bot", title: "Tu bot" },
      { slug: "landing", title: "Tu landing" },
    ],
  },
  {
    title: "Referencia",
    pages: [
      { slug: "referencia", title: "Endpoints" },
      { slug: "errores", title: "Errores" },
      { slug: "cambios", title: "Cambios" },
    ],
  },
];

/** La URL pública de una página de la doc (canonical). */
export const docsCanonical = (pathname: string) => {
  const slug = pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  return slug ? `${DOCS_URL}/${slug}` : DOCS_URL;
};
