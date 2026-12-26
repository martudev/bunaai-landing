import addon from "./api/system.json";

/**
 * "Tu sistema" de las cuentas v2 (buna-api api/plans.ts SYSTEM_ADDON): incluido
 * con el bot, o un extra con precio fijo sin bot.
 *
 * SYSTEM_PUBLIC muestra lo suyo en términos y privacidad. Está en false hasta
 * que se abra a todas las cuentas (docs/tu-sistema.md). Al prenderlo, además,
 * cambiar la fecha de las dos páginas y TERMS_VERSION en buna-api
 * (api/signup.ts): cada cuenta los vuelve a aceptar al entrar.
 */
export const SYSTEM_PUBLIC = false;
export const SYSTEM_ADDON = addon;
