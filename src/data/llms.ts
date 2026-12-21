/**
 * docs.buna.ai/llms.txt y /llms-full.txt (https://llmstxt.org): la doc en
 * texto plano para que una IA (Claude, Cursor…) escriba código contra la API
 * sin adivinar. Se arma en el build desde las mismas páginas .md y los JSON
 * que exporta buna-api: no se escribe a mano.
 */
import errors from "./api/errors.json";
import events from "./api/events.json";
import plans from "./api/plans.json";
import spec from "../../public/docs/openapi.json";
import { API_URL, DOCS_NAV, DOCS_URL, MCP_URL } from "./docs";

const sources = import.meta.glob<string>("../pages/docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const pages = DOCS_NAV.flatMap((g) => g.pages);

/** Front matter de una página .md: { title, description } y el cuerpo. */
const parse = (raw: string) => {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm = Object.fromEntries(
    (m?.[1] ?? "")
      .split("\n")
      .map((l) => l.match(/^(\w+):\s*(.*)$/))
      .filter((x): x is RegExpMatchArray => !!x)
      .map((x) => [x[1], x[2]!.trim()]),
  );
  return { title: fm.title as string | undefined, description: fm.description as string | undefined, body: raw.slice(m?.[0].length ?? 0).trim() };
};

/** Los links relativos de la doc ("webhooks#x", "openapi.json") → absolutos. */
const absolute = (md: string) =>
  md.replace(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g, (_, link: string) => `](${DOCS_URL}/${link})`);

const mdPage = (slug: string) => {
  const raw = sources[`../pages/docs/${slug}.md`];
  return raw ? parse(raw) : undefined;
};

type Op = { summary?: string; description?: string; "x-buna-scope"?: string };

const endpointsText = () =>
  Object.entries(spec.paths as Record<string, Record<string, Op>>)
    .flatMap(([path, ops]) =>
      Object.entries(ops).map(([method, op]) => {
        const summary = op.summary ? `${op.summary.replace(/[.\s]*$/, "")}.` : "";
        const scope = op["x-buna-scope"] ? ` Permiso: \`${op["x-buna-scope"]}\`.` : "";
        const head = `### ${method.toUpperCase()} ${path}\n${summary}${scope}`;
        return op.description ? `${head}\n\n${op.description}` : head;
      }),
    )
    .join("\n\n");

const errorsText = () =>
  errors
    .map((e) => `- \`${e.code}\` (HTTP ${e.http}${e.retryable ? ", se puede reintentar" : ""}): ${e.message} Qué hacer: ${e.next_step}`)
    .join("\n");

const plansText = () =>
  plans
    .map(
      (p) =>
        `- ${p.name} (\`${p.id}\`): ${p.priceArs ? `$${p.priceArs.toLocaleString("es-AR")} por mes` : "gratis"}, ${p.monthlyMessages.toLocaleString("es-AR")} mensajes por mes, ${p.requestsPerMinute} pedidos por minuto, historial de ${p.retentionDays} días.`,
    )
    .join("\n");

const INTRO = `> API para mandar y recibir mensajes por el WhatsApp oficial de un negocio, con webhooks firmados y un servidor MCP. El número sigue funcionando en la app WhatsApp Business del celular.

- URL base: ${API_URL}
- Autenticación: header \`Authorization: Bearer <clave>\`. La clave (\`buna_live_…\`) la crea el usuario en https://app.buna.ai/whatsapp/api y se muestra una sola vez; en el código va en una variable de entorno, nunca en el navegador ni en una app móvil.
- Webhooks: uno por evento (\`POST /webhooks\` con \`{ "url", "event" }\`), firmados con HMAC-SHA256 en \`Buna-Signature\`.
- MCP: ${MCP_URL}
- OpenAPI 3.1: ${DOCS_URL}/openapi.json`;

/** El índice: qué hay y dónde. */
export const llmsTxt = () => {
  const groups = DOCS_NAV.map((g) => {
    const lines = g.pages.map((p) => {
      const desc = mdPage(p.slug)?.description;
      return `- [${p.title}](${DOCS_URL}/${p.slug})${desc ? `: ${desc}` : ""}`;
    });
    return `## ${g.title}\n\n${lines.join("\n")}`;
  });
  return `# API de WhatsApp de Buna

${INTRO}

Toda la documentación en un solo texto: ${DOCS_URL}/llms-full.txt

${groups.join("\n\n")}

## Optional

- [openapi.json](${DOCS_URL}/openapi.json): especificación completa con todos los campos.
`;
};

/** Toda la doc junta, para pasarla entera a una IA. */
export const llmsFullTxt = () => {
  const sections = pages.map((p) => {
    const page = mdPage(p.slug);
    if (page) return `# ${page.title ?? p.title}\n\nFuente: ${DOCS_URL}/${p.slug}\n\n${absolute(page.body)}`;
    if (p.slug === "referencia")
      return `# Endpoints\n\nFuente: ${DOCS_URL}/referencia\n\nURL base ${API_URL}. Todos los campos: ${DOCS_URL}/openapi.json\n\n${endpointsText()}`;
    if (p.slug === "errores")
      return `# Errores\n\nFuente: ${DOCS_URL}/errores\n\nForma: \`{ "error": { code, type, message, next_step, retryable, retry_after, details, meta, request_id, docs_url } }\`. Manejarlos por \`code\`, que no cambia nunca.\n\n${errorsText()}`;
    if (p.slug === "limites")
      return `# Límites y planes\n\nFuente: ${DOCS_URL}/limites\n\nWebhooks sin límite en todos los planes. Los 429 traen \`Retry-After\`.\n\n${plansText()}`;
    return `# ${p.title}\n\nFuente: ${DOCS_URL}/${p.slug} (página con calculadora: verla en el navegador).`;
  });
  return `# API de WhatsApp de Buna

${INTRO}

Eventos de webhook: ${events.map((e) => `\`${e}\``).join(", ")}.

${sections.join("\n\n---\n\n")}
`;
};
