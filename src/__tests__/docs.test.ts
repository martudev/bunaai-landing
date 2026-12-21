import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DOCS_NAV, docsCanonical } from "../data/docs";
import { API_CTA, API_SIGNUP_OPEN } from "../data/site";
import { SOLUTIONS } from "../data/solutions";
import errors from "../data/api/errors.json";

const ROOT = join(import.meta.dirname, "../..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");
const slugs = DOCS_NAV.flatMap((g) => g.pages.map((p) => p.slug));
/** Páginas de la doc (los .txt.ts son llms.txt y llms-full.txt, no van en el menú). */
const docFiles = readdirSync(join(ROOT, "src/pages/docs")).filter((f) => /\.(md|astro)$/.test(f));
const TEXT_FILES = ["openapi.json", "llms.txt", "llms-full.txt"];
const allSources = (dir: string): string[] =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? allSources(`${dir}/${f.name}`) : [`${dir}/${f.name}`],
  );

describe("docs.buna.ai", () => {
  it("cada página del menú existe y no sobra ninguna", () => {
    const pages = docFiles.map((f) => f.replace(/\.(md|astro)$/, "")).sort();
    expect(pages).toEqual([...slugs].sort());
  });

  it("los links entre páginas de la doc son relativos y existen", () => {
    for (const file of docFiles) {
      const text = read(`src/pages/docs/${file}`);
      const links = [
        ...[...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]!),
        ...[...text.matchAll(/href="([^"{]+)"/g)].map((m) => m[1]!),
      ].filter((l) => !/^(https?:|mailto:|#)/.test(l));
      for (const link of links) {
        expect(link.startsWith("/"), `${file}: ${link} tiene que ser relativo`).toBe(false);
        const page = link.split("#")[0]!;
        expect(slugs.includes(page) || TEXT_FILES.includes(page), `${file}: ${link}`).toBe(true);
      }
    }
  });

  it("los links a docs.buna.ai desde todo el sitio van a páginas que existen", () => {
    const text = allSources("src")
      .filter((f) => !f.includes("__tests__"))
      .map(read)
      .join("\n");
    for (const [, page, anchor] of text.matchAll(/https:\/\/docs\.buna\.ai\/([\w-]+)(?:#([\w-]+))?/g)) {
      expect(slugs.includes(page!) || ["openapi", "llms", "llms-full"].includes(page!), page).toBe(true);
      if (page === "errores" && anchor) expect(errors.map((e) => e.code)).toContain(anchor);
    }
  });

  it("cada error tiene su ancla (el docs_url de la API apunta a errores#<code>)", () => {
    const codes = errors.map((e) => e.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(read("src/pages/docs/errores.astro")).toContain("<h3 id={e.code}>");
    expect(codes).toContain("outside_24h_window");
  });

  it("canonical en docs.buna.ai, sin /docs", () => {
    expect(docsCanonical("/docs/webhooks")).toBe("https://docs.buna.ai/webhooks");
    expect(docsCanonical("/docs/webhooks/")).toBe("https://docs.buna.ai/webhooks");
  });

  it("vercel.json: docs.buna.ai sirve /docs; www redirige; la raíz va a empezar", () => {
    const v = JSON.parse(read("vercel.json"));
    expect(v.rewrites).toContainEqual({
      source: "/:path*",
      has: [{ type: "host", value: "docs.buna.ai" }],
      destination: "/docs/:path*",
    });
    expect(v.redirects.find((r: { source: string }) => r.source === "/").destination).toBe("/empezar");
    expect(v.redirects.find((r: { source: string }) => r.source === "/docs/:path*").destination).toBe(
      "https://docs.buna.ai/:path*",
    );
  });

  it("ninguna página de la doc se llama como una de www (en Vercel gana el archivo y no se reescribe)", () => {
    const rootPages = [
      ...readdirSync(join(ROOT, "src/pages"))
        .filter((f) => /\.(astro|md)$/.test(f))
        .map((f) => f.replace(/\.(astro|md)$/, "")),
      ...SOLUTIONS.map((s) => s.slug),
      ...readdirSync(join(ROOT, "public")),
    ];
    for (const slug of [...slugs, ...TEXT_FILES]) expect(rootPages, slug).not.toContain(slug);
  });

  it("la doc no va en el sitemap de www", () => {
    expect(read("astro.config.mjs")).toContain('!page.includes("/docs")');
  });

  it("openapi.json publicado es OpenAPI 3.1", () => {
    const spec = JSON.parse(read("public/docs/openapi.json"));
    expect(spec.openapi).toBe("3.1.0");
    expect(Object.keys(spec.paths).length).toBeGreaterThan(10);
  });
});

describe("llms.txt y llms-full.txt", () => {
  it("el índice enlaza todas las páginas con URL absoluta", async () => {
    const { llmsTxt } = await import("../data/llms");
    const t = llmsTxt();
    expect(t.startsWith("# API de WhatsApp de Buna")).toBe(true);
    for (const slug of slugs) expect(t).toContain(`https://docs.buna.ai/${slug})`);
    expect(t).toContain("https://docs.buna.ai/llms-full.txt");
  });

  it("el completo trae cada página, endpoints, errores y eventos, sin links relativos", async () => {
    const { llmsFullTxt } = await import("../data/llms");
    const t = llmsFullTxt();
    for (const slug of slugs) expect(t).toContain(`Fuente: https://docs.buna.ai/${slug}`);
    expect(t).toContain("Buna-Signature");
    expect(t).toContain("POST /webhooks");
    expect(t).toContain("`outside_24h_window`");
    expect(t).toContain("`message.received`");
    expect(t).not.toContain("layout: ../../layouts");
    expect(t).not.toMatch(/\]\((?!https?:|mailto:|#)[^)]+\)/);
  });

  it("los ejemplos crean webhooks con un solo event, como pide la API", () => {
    for (const f of docFiles) expect(read(`src/pages/docs/${f}`), f).not.toContain('"events":');
  });
});

describe("home (API de WhatsApp)", () => {
  it("con el registro cerrado, el CTA no lleva al registro", () => {
    if (!API_SIGNUP_OPEN) expect(API_CTA.primary.href).not.toContain("/registro");
    else expect(API_CTA.primary.href).toBe("https://app.buna.ai/registro");
  });

  it("la home es la API y la de automatización quedó en /automatizacion", () => {
    expect(read("src/pages/index.astro")).toContain('product="api"');
    expect(read("src/pages/automatizacion.astro")).toContain("<Hero />");
  });
});

describe("calculadora del costo de Meta", () => {
  it("da lo mismo que buna-api (src/api/metaRates.ts, mismos casos)", async () => {
    const { estimateMetaCost } = await import("../lib/metaCost");
    expect(estimateMetaCost({ marketing: 0, utility: 0, replies: 1_000 })).toMatchObject({ ars: 0, usd: 0, billableReplies: 0 });
    expect(estimateMetaCost({ marketing: 0, utility: 0, replies: 1_001 })).toMatchObject({ ars: 38, usd: 0.03 });
    expect(estimateMetaCost({ marketing: 500, utility: 300, replies: 3_000 })).toMatchObject({ ars: 131_445, usd: 90.7 });
    expect(estimateMetaCost({ marketing: 1_000, utility: 0, replies: 1_000 }).plan?.id).toBe("starter");
    expect(estimateMetaCost({ marketing: 1_000, utility: 0, replies: 1_001 }).plan?.id).toBe("pro");
    expect(estimateMetaCost({ marketing: 40_001, utility: 0, replies: 0 }).plan).toBeNull();
    expect(estimateMetaCost({ marketing: -5, utility: Number.NaN, replies: 2.9 })).toMatchObject({ ars: 0, totalMessages: 2 });
  });
});
