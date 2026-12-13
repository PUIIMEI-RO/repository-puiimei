/**
 * Pasul 7 (AD15): analizele rețelei din datele reale, cu filtre (județ, gospodărie, perioadă). Model pur: primește
 * colecțiile deja citite și întoarce indicatorii. Simulările (`_temp`) nu intră niciodată. Nu inventează cantități:
 * „produs” și „livrat” vin din decont (kg acceptate la livrare), nu din estimări pe pui.
 */

export interface AFarm { slug: string; name: string; county?: string; active?: boolean }
export interface ALot { code: string; farmSlug: string; startDate: string; growthDays: number; totalBirds: number; reservedBirds: number; pens?: number; closed?: boolean; _temp?: string }
export interface APreorder { id: string; createdAt: string; status: string; birds: number; lotCode: string | null; customer: { email: string; phone: string }; _temp?: string }
export interface ASettlement { id: string; lotCode: string; farmSlug: string; deliveredGrams: number; grossBani: number; parts: { role: string; bani: number }[]; at: string; _temp?: string }
export interface AFeeInvoice { farmSlug: string; status: string; totalBani?: number; issueDate?: string }
export interface AIncident { farmSlug: string; status: string; severity: string; reportedAt: string }

export interface AnalyticsFilter {
  county?: string;
  farmSlug?: string;
  /** Perioada (AAAA-LL-ZZ, inclusiv) pentru fluxuri: comenzi, livrări, facturi, incidente raportate. */
  from?: string;
  to?: string;
}

export interface Indicators {
  farms: { total: number; active: number; inactive: number };
  lots: { planned: number; growing: number; finished: number };
  pensActive: number;
  birdsGrowing: number;
  orders: { confirmed: number; delivered: number; cancelled: number };
  clients: number;
  deliveredGrams: number;
  /** Valoarea producției gospodăriilor (decontul brut al livrărilor acceptate). */
  productionBani: number;
  /** Partea companiei din decont (onorariul, înainte de facturare). */
  companyShareBani: number;
  /** Onorarii facturate (emise sau plătite) în perioadă. */
  feesInvoicedBani: number;
  incidentsOpen: number;
  incidentsReported: number;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;
/** Filtrele din adresă (aceleași pentru pagină și pentru raportul CSV): judet, gospodarie, de, pana. */
export function filterFromParams(get: (k: string) => string): AnalyticsFilter {
  return { county: get("judet") || undefined, farmSlug: get("gospodarie") || undefined, from: ISO.test(get("de")) ? get("de") : undefined, to: ISO.test(get("pana")) ? get("pana") : undefined };
}

const inPeriod = (iso: string | undefined, f: AnalyticsFilter) => {
  if (!iso) return !f.from && !f.to;
  const d = iso.slice(0, 10);
  return (!f.from || d >= f.from) && (!f.to || d <= f.to);
};

const dayOf = (lot: ALot, today: string) => Math.floor((Date.parse(today) - Date.parse(lot.startDate)) / 86400_000);

export function lotPhase(lot: ALot, today: string): "planned" | "growing" | "finished" {
  const day = dayOf(lot, today);
  if (day < 0) return "planned";
  return day < lot.growthDays ? "growing" : "finished";
}

export function computeIndicators(d: { farms: AFarm[]; lots: ALot[]; preorders: APreorder[]; settlements: ASettlement[]; invoices: AFeeInvoice[]; incidents: AIncident[] }, f: AnalyticsFilter, today: string): Indicators {
  const farms = d.farms.filter((x) => (!f.county || x.county === f.county) && (!f.farmSlug || x.slug === f.farmSlug));
  const slugs = new Set(farms.map((x) => x.slug));
  const lots = d.lots.filter((l) => !l._temp && slugs.has(l.farmSlug));
  const lotCodes = new Set(lots.map((l) => l.code));
  const orders = d.preorders.filter((p) => !p._temp && p.lotCode && lotCodes.has(p.lotCode) && inPeriod(p.createdAt, f));
  const sett = d.settlements.filter((s) => !s._temp && slugs.has(s.farmSlug) && inPeriod(s.at, f));
  const growing = lots.filter((l) => lotPhase(l, today) === "growing");
  const clientKeys = new Set(orders.filter((p) => p.status !== "anulata").map((p) => (p.customer.email || p.customer.phone).trim().toLowerCase()));
  return {
    farms: { total: farms.length, active: farms.filter((x) => x.active !== false).length, inactive: farms.filter((x) => x.active === false).length },
    lots: { planned: lots.filter((l) => lotPhase(l, today) === "planned").length, growing: growing.length, finished: lots.filter((l) => lotPhase(l, today) === "finished").length },
    pensActive: growing.reduce((t, l) => t + (l.pens ?? 1), 0),
    birdsGrowing: growing.reduce((t, l) => t + (l.reservedBirds || l.totalBirds), 0),
    orders: {
      confirmed: orders.filter((p) => !["noua", "anulata"].includes(p.status)).length,
      delivered: orders.filter((p) => p.status === "livrata").length,
      cancelled: orders.filter((p) => p.status === "anulata").length,
    },
    clients: clientKeys.size,
    deliveredGrams: sett.reduce((t, s) => t + s.deliveredGrams, 0),
    productionBani: sett.reduce((t, s) => t + s.grossBani, 0),
    companyShareBani: sett.reduce((t, s) => t + (s.parts.find((p) => p.role === "companie")?.bani ?? 0), 0),
    feesInvoicedBani: d.invoices.filter((i) => slugs.has(i.farmSlug) && (i.status === "emisa" || i.status === "platita") && inPeriod(i.issueDate, f)).reduce((t, i) => t + (i.totalBani ?? 0), 0),
    incidentsOpen: d.incidents.filter((i) => slugs.has(i.farmSlug) && i.status !== "inchis").length,
    incidentsReported: d.incidents.filter((i) => slugs.has(i.farmSlug) && inPeriod(i.reportedAt, f)).length,
  };
}

/** Defalcarea pe județ sau pe gospodărie: aceiași indicatori, pe fiecare grup (AD15, comparații). */
export function breakdown(d: Parameters<typeof computeIndicators>[0], f: AnalyticsFilter, by: "county" | "farm", today: string) {
  const farms = d.farms.filter((x) => (!f.county || x.county === f.county) && (!f.farmSlug || x.slug === f.farmSlug));
  const keys = by === "county" ? [...new Set(farms.map((x) => x.county ?? "—"))] : farms.map((x) => x.slug);
  return keys
    .map((k) => {
      const sub = by === "county" ? { ...f, county: k === "—" ? undefined : k } : { ...f, farmSlug: k };
      const label = by === "county" ? k : (farms.find((x) => x.slug === k)?.name ?? k);
      return { key: k, label, ind: computeIndicators(by === "county" && k === "—" ? { ...d, farms: farms.filter((x) => !x.county) } : d, sub, today) };
    })
    .sort((a, b) => b.ind.deliveredGrams - a.ind.deliveredGrams || a.label.localeCompare(b.label, "ro"));
}

const csvCell = (v: string | number) => {
  // Fără formule în Excel (=, +, -, @ la început de text), apoi ghilimele doar unde trebuie.
  const s = typeof v === "string" && /^[=+\-@]/.test(v) ? `'${v}` : String(v);
  return /[";\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Raportul pe gospodării (CSV, separator „;”, ca în Excel românesc). Fără date personale ale clienților. */
export function breakdownCsv(rows: ReturnType<typeof breakdown>, money = true): string {
  const lei = (b: number) => (b / 100).toFixed(2).replace(".", ",");
  const head = ["Grup", "Loturi în creștere", "Pui în creștere", "Comenzi confirmate", "Comenzi livrate", "Clienți", "Kg livrate", ...(money ? ["Valoarea producției (lei)", "Partea companiei (lei)", "Onorarii facturate (lei)"] : []), "Incidente deschise"];
  const lines = rows.map((r) => [r.label, r.ind.lots.growing, r.ind.birdsGrowing, r.ind.orders.confirmed, r.ind.orders.delivered, r.ind.clients, (r.ind.deliveredGrams / 1000).toFixed(1).replace(".", ","), ...(money ? [lei(r.ind.productionBani), lei(r.ind.companyShareBani), lei(r.ind.feesInvoicedBani)] : []), r.ind.incidentsOpen].map(csvCell).join(";"));
  return [head.join(";"), ...lines].join("\r\n");
}
