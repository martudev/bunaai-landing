import addon from "./api/bot.json";

/**
 * El bot de las cuentas v2 (buna-api api/plans.ts BOT_ADDON): un extra con
 * precio fijo que se suma a cualquier plan de la API.
 *
 * BOT_PUBLIC lo muestra en precios, preguntas, términos y privacidad. Abierto a
 * todas las cuentas v2 desde el 2026-12-26 (docs/plan-cuenta-unica.md, fase 7).
 * Si cambian las condiciones: la fecha de los términos y TERMS_VERSION en
 * buna-api (api/signup.ts), para que cada cuenta los vuelva a aceptar.
 */
export const BOT_PUBLIC = true;
export const BOT_ADDON = addon;
