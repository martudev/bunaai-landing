import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { breadcrumbSchema, faqSchema, organizationSchema, softwareSchema } from "../data/schema";
import { SITE, TRIAL_DAYS, whatsappLink } from "../data/site";
import { SOLUTIONS, getSolution } from "../data/solutions";
import { annualTotalUsd, formatPrice, formatRate, formatUsd, parseRate, toArs } from "../data/usdRate";

const ROOT = join(import.meta.dirname, "../..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

/** Carga data/pricing.ts con estas respuestas de buna-api y dolarapi (null = caída). */
async function pricing(buna: unknown = null, dolarapi: unknown = null) {
  vi.resetModules();
  vi.stubGlobal("fetch", async (url: string) => {
    const body = url.includes("buna.ai") ? buna : url.includes("dolarapi.com") ? dolarapi : null;
    if (body === null) throw new TypeError("fetch failed");
    return new Response(JSON.stringify(body));
  });
  return import("../data/pricing");
}
let prices: Awaited<ReturnType<typeof pricing>>;
beforeEach(async () => void (prices = await pricing({ rate: 2000 })));

describe("precio en pesos", () => {
  it("por mes, por año y por mes pagando el año", () => {
    expect(toArs(35, 2138.5)).toBe(74848);
    expect(toArs(35, 2138.5, "annualTotal")).toBe(748475);
    expect(annualTotalUsd(35)).toBe(350);
  });

  it("nunca muestra por mes menos de lo que se termina pagando en el año", () => {
    for (let rate = 2000; rate < 2100; rate += 0.5) {
      expect(toArs(89, rate, "annualMonthly") * 12).toBeGreaterThanOrEqual(89 * 10 * rate);
    }
  });

  it("formato argentino", () => {
    expect([formatPrice(44370), formatRate(2138.5), formatRate(2140), formatUsd(1249)]).toEqual(["$44.370", "$2.138,50", "$2.140", "USD 1.249"]);
  });

  it("dólar del día: buna-api, si no dolarapi, si no el fijo", async () => {
    expect(prices.BUNA_USD_RATE).toBe(2000);
    expect((await pricing(null, { venta: 2100 })).BUNA_USD_RATE).toBe(2100);
    expect((await pricing({ rate: "x" }, { venta: 0 })).BUNA_USD_RATE).toBeGreaterThan(1000);
    for (const bad of [null, {}, { rate: 0 }, { rate: -1 }, { rate: "2000" }, { rate: NaN }]) expect(parseRate(bad)).toBeNull();
  });
});

describe("planes", () => {
  it("la tabla comparativa dice lo mismo que las tarjetas", () => {
    const rows = new Map(prices.PLAN_COMPARISON.flatMap((g) => g.rows).map((r) => [r.feature, r.values]));
    const listed = prices.PLANS.flatMap((plan, i) => plan.features.map((feature) => ({ i, feature: feature as string })));
    for (const { i, feature } of listed) {
      const values = rows.get(feature);
      if (!values) continue;
      // Desde el plan que la anuncia para arriba, incluida; más abajo, no.
      values.forEach((value, j) => expect(!!value, `${feature} (${prices.PLANS[j]!.name})`).toBe(j >= i));
    }
    expect(listed.filter((l) => rows.has(l.feature)).length).toBeGreaterThan(10);
  });

  it("Business se charla; el resto va a la prueba gratis", () => {
    const [starter, , business] = prices.PLANS;
    expect(prices.planCta(starter)).toEqual({ label: `Probalo ${TRIAL_DAYS} días gratis`, href: "/demo" });
    expect(prices.planCta(business).href).toBe(`https://wa.me/${SITE.whatsapp}?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20del%20plan%20Business%20de%20BunaAI.`);
  });

  // Solo con buna-api clonada al lado (en Vercel no está).
  const bunaApi = join(ROOT, "../services/buna-api/src/services/billing/pricing.ts");
  it.skipIf(!existsSync(bunaApi))("los precios son los que cobra buna-api", () => {
    const source = readFileSync(bunaApi, "utf8");
    for (const plan of prices.PLANS) {
      expect(Number(new RegExp(`${plan.id}: (\\d+)`).exec(source)?.[1]), plan.id).toBe(plan.priceUsd);
    }
    expect(Number(/ANNUAL_MONTHS_PAID = (\d+)/.exec(source)?.[1])).toBe(prices.ANNUAL_MONTHS_PAID);
  });
});

describe("páginas para Google", () => {
  it("cada una con su dirección, título y descripción que entran en el resultado", () => {
    const unique = (key: "slug" | "title" | "description" | "h1") => expect(new Set(SOLUTIONS.map((s) => s[key])).size).toBe(SOLUTIONS.length);
    (["slug", "title", "description", "h1"] as const).forEach(unique);
    for (const s of SOLUTIONS) {
      expect(s.slug).toMatch(/^[a-z0-9-]+$/);
      expect(s.title.length, s.slug).toBeLessThanOrEqual(60);
      expect(s.description.length, s.slug).toBeLessThanOrEqual(160);
      expect(s.h1).not.toBe(s.title);
    }
  });

  it("las relacionadas existen y ninguna se recomienda a sí misma", () => {
    for (const s of SOLUTIONS) {
      expect(s.related.length).toBeGreaterThanOrEqual(2);
      for (const slug of s.related) expect(getSolution(slug), `${s.slug} → ${slug}`).toBeDefined();
      expect(s.related).not.toContain(s.slug);
    }
  });

  it("datos estructurados con direcciones completas", () => {
    expect(breadcrumbSchema([{ name: "Precios", path: "/precios" }]).itemListElement[0]).toMatchObject({ position: 1, item: `${SITE.url}/precios` });
    expect(faqSchema([{ question: "¿a?", answer: "b" }]).mainEntity[0]).toMatchObject({ name: "¿a?", acceptedAnswer: { text: "b" } });
    expect(organizationSchema().sameAs).not.toContain(null);
    expect(softwareSchema({ lowPrice: 35, highPrice: 249, currency: "USD", offerCount: 3 }).offers).toMatchObject({ lowPrice: 35, highPrice: 249 });
  });

  it("robots.txt apunta al sitemap del mismo dominio", async () => {
    const { GET } = await import("../pages/robots.txt");
    expect(await (await GET({} as never)).text()).toContain(`Sitemap: ${SITE.url}/sitemap-index.xml`);
  });
});

it("ningún link interno está roto", () => {
  const files = (dir: string): string[] =>
    readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(`${dir}/${f.name}`) : [`${dir}/${f.name}`]));
  const sources = files("src").filter((f) => !f.includes("__tests__") && /\.(astro|ts)$/.test(f));
  const all = sources.map(read).join("\n");
  const pages = new Set(["/", ...SOLUTIONS.map((s) => `/${s.slug}`), ...files("src/pages").map((f) => `/${relative("src/pages", f).replace(/\.(astro|ts)$/, "")}`)]);
  const links = new Set([...all.matchAll(/href[:=]\s*"(\/[^"]*)"/g)].map((m) => m[1]!));
  expect(links.size).toBeGreaterThan(8);
  for (const link of links) {
    const [path, anchor] = link.split("#") as [string, string?];
    expect(pages.has(path || "/") || existsSync(join(ROOT, "public", path)), link).toBe(true);
    if (anchor) expect(all.includes(`id="${anchor}"`) || all.includes(`id: "${anchor}"`), link).toBe(true);
  }
});

it("link de WhatsApp: el mensaje va escapado", () => {
  expect(whatsappLink("¿a & b?")).toBe(`https://wa.me/${SITE.whatsapp}?text=%C2%BFa%20%26%20b%3F`);
});

it("el archivo que identifica a Buna ante otros servicios es JSON válido y solo vuelve a Buna", () => {
  const metadata = JSON.parse(read("public/.well-known/oauth-client-metadata"));
  for (const uri of metadata.redirect_uris) expect(new URL(uri).hostname).toMatch(/\.buna\.ai$/);
});

it("sistema: términos y privacidad lo nombran solo cuando se abre", async () => {
  const { SYSTEM_ADDON, SYSTEM_PUBLIC } = await import("../data/system");
  expect(SYSTEM_ADDON).toEqual({ priceArs: 29900, trialDays: 30, graceDays: 7, deleteAfterDays: 30 });
  for (const page of ["terminos", "privacidad"]) {
    const text = read(`src/pages/${page}.astro`);
    // Sin lo que depende del permiso, no queda nada del sistema a la vista.
    const always = text.replace(/\{\s*SYSTEM_PUBLIC && \([\s\S]*?\n\s*\)\s*\}/g, "").replace(/\{SYSTEM_PUBLIC && "[^"]*"\}/g, "");
    expect(text.length).toBeGreaterThan(always.length);
    if (!SYSTEM_PUBLIC) expect(always).not.toMatch(/SYSTEM_ADDON\.|su sistema|el sistema se apaga|sistema propio/i);
  }
});

describe("bot y landing", () => {
  it("la doc y las preguntas dicen los mismos números que buna-api", async () => {
    const { BOT_ADDON, BOT_PUBLIC } = await import("../data/bot");
    const { API_FAQS } = await import("../data/api");
    expect(API_FAQS.some((f) => f.question.includes("el bot"))).toBe(BOT_PUBLIC);
    const doc = read("src/pages/docs/bot.md");
    expect(doc).toContain(`$${BOT_ADDON.priceArs.toLocaleString("es-AR")} por mes`);
    expect(doc).toContain(`${BOT_ADDON.trialDays} días son gratis`);
    expect(doc).toContain(`${BOT_ADDON.messagesPerMinute} mensajes por minuto`);
  });

  // Solo con buna-api clonada al lado (en Vercel no está).
  const signup = join(ROOT, "../services/buna-api/src/api/signup.ts");
  it.skipIf(!existsSync(signup))("la versión de los términos que se acepta es la fecha de la página", () => {
    const [y, m, d] = /TERMS_VERSION = '([\d-]+)'/.exec(readFileSync(signup, "utf8"))![1]!.split("-").map(Number) as [number, number, number];
    const months = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ");
    expect(read("src/pages/terminos.astro")).toContain(`updated="${d} de ${months[m - 1]} de ${y}"`);
  });
});
