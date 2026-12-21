import type { APIRoute } from "astro";
import { llmsFullTxt } from "../../data/llms";

/** docs.buna.ai/llms-full.txt: la doc en texto plano para IAs (src/data/llms.ts). */
export const GET: APIRoute = () =>
  new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
