import type { APIRoute } from "astro";
import { llmsTxt } from "../../data/llms";

/** docs.buna.ai/llms.txt: la doc en texto plano para IAs (src/data/llms.ts). */
export const GET: APIRoute = () =>
  new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
