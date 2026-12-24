import addon from "./api/bot.json";

/**
 * El bot de las cuentas v2 (buna-api api/plans.ts BOT_ADDON): un extra con
 * precio fijo que se suma a cualquier plan de la API.
 *
 * BOT_PUBLIC lo muestra en precios, preguntas y términos. Está en false hasta
 * que se abra a todas las cuentas (docs/plan-cuenta-unica.md, fase 7). Al
 * prenderlo, además:
 *  - mover src/drafts/bot.md a src/pages/docs/bot.md y sumarla a DOCS_NAV;
 *  - cambiar la fecha de los términos, y TERMS_VERSION en buna-api
 *    (api/signup.ts): cada cuenta los vuelve a aceptar al entrar.
 */
export const BOT_PUBLIC = false;
export const BOT_ADDON = addon;
