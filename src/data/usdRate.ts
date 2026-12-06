/**
 * Cuentas del precio en pesos de los planes, compartidas entre el build
 * (data/pricing.ts) y el script que actualiza los montos en el navegador
 * (components/sections/UsdRateUpdater.astro). Sin top-level await: este
 * archivo también va en el bundle del navegador.
 *
 * Los planes están en USD y se cobran en pesos por Mercado Pago con el dólar
 * Buna del día del cobro (lo da buna-api). Los pesos de la landing son una
 * referencia con el dólar de hoy.
 */

/** Endpoint público de buna-api con el dólar Buna de hoy. */
export const USD_RATE_URL = "https://api.buna.ai/usd-rate";

/** Pago anual: se pagan 10 meses y se usan 12 ("2 meses gratis"). */
export const ANNUAL_MONTHS_PAID = 10;

/** Cómo se pasa un precio mensual en USD a los pesos que se muestran. */
export type ArsMode = "monthly" | "annualMonthly" | "annualTotal";

/**
 * Pesos que se muestran, redondeados a entero. El equivalente mensual del
 * anual redondea para arriba: nunca mostrar un precio por mes más bajo que el
 * que realmente se paga.
 */
export function toArs(usdPerMonth: number, rate: number, mode: ArsMode = "monthly") {
  if (mode === "annualTotal") return Math.round(usdPerMonth * ANNUAL_MONTHS_PAID * rate);
  if (mode === "annualMonthly") return Math.ceil((usdPerMonth * ANNUAL_MONTHS_PAID * rate) / 12);
  return Math.round(usdPerMonth * rate);
}

/** USD del pago anual de un plan. */
export function annualTotalUsd(usdPerMonth: number) {
  return usdPerMonth * ANNUAL_MONTHS_PAID;
}

/** "$44.370": el formato con el que se muestra cualquier monto en pesos. */
export function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-AR")}`;
}

/** "$2.138,50": el dólar, con centavos si tiene. */
export function formatRate(rate: number) {
  const cents = Number.isInteger(rate) ? 0 : 2;
  return `$${rate.toLocaleString("es-AR", { minimumFractionDigits: cents, maximumFractionDigits: 2 })}`;
}

/** "USD 29" */
export function formatUsd(amount: number) {
  return `USD ${amount.toLocaleString("es-AR")}`;
}

/** Valida la respuesta de /usd-rate: un dólar razonable o null. */
export function parseRate(data: unknown): number | null {
  const rate = (data as { rate?: unknown } | null)?.rate;
  return typeof rate === "number" && Number.isFinite(rate) && rate > 0 ? rate : null;
}
