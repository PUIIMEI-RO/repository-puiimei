/**
 * ML09 / MZ09 – planificarea sacrificării și urmărirea livrării pentru manageri (local și zonal).
 * Funcții pure: primesc datele deja filtrate pe teritoriul managerului și calculează fereastra de sacrificare,
 * efectivul estimat, verificările premergătoare și stadiul coletelor. Nu decid nimic: managerul vede și semnalează.
 */
import { slaughterWindow } from "./feed-supply.ts";

const DAY = 86_400_000;
const at = (iso: string) => Date.parse(`${iso.slice(0, 10)}T12:00:00Z`);
export const daysBetween = (from: string, to: string) => Math.round((at(to) - at(from)) / DAY);

export type SlaughterState = "curand" | "fereastra" | "depasit";
export const SLAUGHTER_STATE_LABEL: Record<SlaughterState, string> = { curand: "în curând", fereastra: "în fereastră", depasit: "fereastră depășită" };

/** Câte zile înainte de fereastră apare lotul în calendar. */
export const PLAN_HORIZON_DAYS = 21;

export interface PlanLot {
  code: string;
  farmSlug: string;
  startDate: string;
  growthDays: number;
  /** Țarcurile pornite (fiecare cu efectivul unui țarc). */
  startedBirds: number;
}
export interface PlanOrder { lotCode: string | null; birds: number; status: string; advance: string }
export interface PlanLoss { lotCode: string; type: string; count?: number }
export interface PlanParcel { lotCode: string | null; birds: number; handover?: unknown; loaded?: unknown; delivered?: unknown; incidents?: { status: string }[] }
export interface PlanCheck { key: string; label: string; ok: boolean; detail?: string }

export interface PlanRow {
  code: string;
  farmSlug: string;
  from: string;
  to: string;
  daysToWindow: number;
  state: SlaughterState;
  started: number;
  losses: number;
  live: number;
  ordered: number;
  /** Pui vii estimați minus pui comandați: negativ = deficit (comenzi neacoperite). */
  balance: number;
  kg: number;
  orders: number;
  unpaid: number;
  checks: PlanCheck[];
  ready: boolean;
  delivery: DeliveryProgress;
}

export interface DeliveryProgress { parcels: number; labelled: number; handedOver: number; loaded: number; delivered: number; openIncidents: number; missing: number }

/** Starea coletelor unui lot față de comenzile lui (etichetat → predat → încărcat → livrat). */
export function deliveryProgress(parcels: PlanParcel[], orders: number): DeliveryProgress {
  return {
    parcels: parcels.length,
    labelled: parcels.length,
    handedOver: parcels.filter((p) => p.handover).length,
    loaded: parcels.filter((p) => p.loaded).length,
    delivered: parcels.filter((p) => p.delivered).length,
    openIncidents: parcels.reduce((s, p) => s + (p.incidents ?? []).filter((i) => i.status !== "inchis").length, 0),
    missing: Math.max(0, orders - parcels.length),
  };
}

export interface PlanInputs {
  lots: PlanLot[];
  orders: PlanOrder[];
  journal: PlanLoss[];
  parcels: PlanParcel[];
  /** Pentru fiecare gospodărie: restricții „livrare” active, documente expirate, incidente critice deschise. */
  farmChecks: Map<string, { restrictions: string[]; expiredDocs: string[]; criticalIncidents: number }>;
  /** Restricțiile „livrare” active impuse doar pe un lot (cheia = codul lotului). */
  lotRestrictions?: Map<string, string[]>;
  windowDays: number;
  avgWeightKg: number;
  today: string;
  horizon?: number;
}

/** Loturile din teritoriu care intră în fereastra de sacrificare în `horizon` zile, sunt în ea sau au depășit-o. */
export function slaughterPlan(input: PlanInputs): PlanRow[] {
  const horizon = input.horizon ?? PLAN_HORIZON_DAYS;
  const rows: PlanRow[] = [];
  for (const lot of input.lots) {
    if (!lot.startedBirds) continue;
    const { from, to } = slaughterWindow(lot, input.windowDays);
    const daysToWindow = daysBetween(input.today, from);
    if (daysToWindow > horizon) continue;
    const orders = input.orders.filter((o) => o.lotCode === lot.code && o.status !== "anulata");
    const parcels = input.parcels.filter((p) => p.lotCode === lot.code);
    const delivery = deliveryProgress(parcels, orders.length);
    // Lotul complet livrat nu mai are nimic de planificat.
    if (orders.length > 0 && delivery.delivered >= orders.length) continue;
    const losses = input.journal.filter((j) => j.lotCode === lot.code && j.type === "mortalitate").reduce((s, j) => s + (j.count ?? 0), 0);
    const live = Math.max(0, lot.startedBirds - losses);
    const ordered = orders.reduce((s, o) => s + o.birds, 0);
    const unpaid = orders.filter((o) => o.advance !== "primita").length;
    const fc = input.farmChecks.get(lot.farmSlug) ?? { restrictions: [], expiredDocs: [], criticalIncidents: 0 };
    const restrictions = [...fc.restrictions, ...(input.lotRestrictions?.get(lot.code) ?? [])];
    const state: SlaughterState = input.today < from ? "curand" : input.today <= to ? "fereastra" : "depasit";
    const checks: PlanCheck[] = [
      { key: "restrictii", label: "Fără restricție sanitară pe livrare", ok: restrictions.length === 0, detail: restrictions.join("; ") || undefined },
      { key: "documente", label: "Documentele gospodăriei în termen", ok: fc.expiredDocs.length === 0, detail: fc.expiredDocs.join("; ") || undefined },
      { key: "incidente", label: "Fără incident critic deschis", ok: fc.criticalIncidents === 0, detail: fc.criticalIncidents ? `${fc.criticalIncidents} deschise` : undefined },
      { key: "efectiv", label: "Efectivul acoperă comenzile", ok: live >= ordered, detail: live < ordered ? `lipsesc ${ordered - live} pui` : undefined },
      { key: "avans", label: "Avansul primit pe toate comenzile", ok: unpaid === 0, detail: unpaid ? `${unpaid} comenzi fără avans primit` : undefined },
      { key: "etichete", label: "Etichete generate pentru toate comenzile", ok: delivery.missing === 0, detail: delivery.missing ? `${delivery.missing} fără etichetă` : undefined },
    ];
    rows.push({
      code: lot.code, farmSlug: lot.farmSlug, from, to, daysToWindow, state,
      started: lot.startedBirds, losses, live, ordered, balance: live - ordered,
      kg: Math.round(live * input.avgWeightKg), orders: orders.length, unpaid,
      // Etichetele se fac la sacrificare: înainte de fereastră lipsa lor nu e o problemă.
      checks: state === "curand" ? checks.filter((c) => c.key !== "etichete") : checks,
      ready: false, delivery,
    });
  }
  for (const r of rows) r.ready = r.checks.every((c) => c.ok);
  return rows.sort((a, b) => a.from.localeCompare(b.from) || a.code.localeCompare(b.code));
}

export interface PlanDay { date: string; lots: PlanRow[]; farms: number; birds: number; busy: boolean }

/** Pragul peste care o zi e marcată „aglomerată” (mai multe gospodării sau volum mare la abator / transport). */
export const BUSY_FARMS = 3;
export const BUSY_BIRDS = 600;

/** Calendarul: loturile grupate după prima zi a ferestrei de sacrificare. */
export function planCalendar(rows: PlanRow[]): PlanDay[] {
  const days = new Map<string, PlanRow[]>();
  for (const r of rows) days.set(r.from, [...(days.get(r.from) ?? []), r]);
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, lots]) => {
    const farms = new Set(lots.map((l) => l.farmSlug)).size;
    const birds = lots.reduce((s, l) => s + l.live, 0);
    return { date, lots, farms, birds, busy: farms >= BUSY_FARMS || birds >= BUSY_BIRDS };
  });
}
