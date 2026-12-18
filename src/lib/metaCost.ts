import rates from "../data/api/meta-rates.json";
import plans from "../data/api/plans.json";

/**
 * Misma cuenta que buna-api src/api/metaRates.ts (estimateMetaCost). Las
 * tarifas vienen de ahí (meta-rates.json, scripts/export-docs.ts); si cambia
 * la cuenta, cambiarla en los tres lados (buna-api, landing-web, app-web).
 */
export const META_RATES = rates;
export type PlanInfo = (typeof plans)[number];

export interface MetaEstimate {
  ars: number;
  usd: number;
  billableReplies: number;
  totalMessages: number;
  plan: PlanInfo | null;
}

const count = (n: number) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

export const estimateMetaCost = (input: { marketing: number; utility: number; replies: number }): MetaEstimate => {
  const marketing = count(input.marketing);
  const utility = count(input.utility);
  const replies = count(input.replies);
  const billableReplies = Math.max(0, replies - rates.freeRepliesPerMonth);
  const cost = (r: { marketing: number; utility: number; service: number }) =>
    marketing * r.marketing + utility * r.utility + billableReplies * r.service;
  const totalMessages = marketing + utility + replies;
  return {
    ars: Math.round(cost(rates.ars)),
    usd: Math.round(cost(rates.usd) * 100) / 100,
    billableReplies,
    totalMessages,
    plan: plans.find((p) => p.monthlyMessages >= totalMessages) ?? null,
  };
};

export const formatArs = (v: number) => `$${Math.round(v).toLocaleString("es-AR")}`;
export const formatUsd = (v: number) =>
  `US$ ${v.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
/** Tarifa por mensaje: "$89,56". */
export const formatRate = (v: number) => `$${v.toLocaleString("es-AR", { maximumFractionDigits: 2 })}`;

/** "1 de octubre de 2026" */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
