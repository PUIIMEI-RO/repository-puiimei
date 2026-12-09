import type { Lot, Preorder } from "./domain";
import type { GrowthEntry } from "./growth-log";
import { GROWTH } from "./growth.ts";

/**
 * C03 (CP-GC08, GC08-05): ce vede clientul din producție. Pur.
 * - Jurnalul lotului FĂRĂ coordonate (nici cele vechi, din notările cu GPS) și fără câmpuri interne.
 * - Mortalitatea reală a lotului (pierderile notate) și efectul ESTIMAT pe comanda proprie, fără datele altor clienți
 *   (doar numere agregate: puii proprii din fiecare țarc, nu cine mai e acolo).
 * - Furajul: tipul (din lot) și numărul de hrăniri notate, fără costuri.
 */

/** Intrarea de jurnal arătată clientului: fără lat / lng și fără alte câmpuri interne. */
export type ClientGrowthEntry = Pick<GrowthEntry, "id" | "lotCode" | "type" | "date" | "at" | "note" | "count" | "pen" | "position" | "photoId" | "vetName"> & { farmSlug: string; by: string };

export function clientJournal(entries: GrowthEntry[]): ClientGrowthEntry[] {
  return entries.map((e) => ({
    id: e.id, lotCode: e.lotCode, farmSlug: e.farmSlug, type: e.type, date: e.date, at: e.at, note: e.note, by: "Gospodarul",
    ...(e.count !== undefined ? { count: e.count } : {}),
    ...(e.pen !== undefined ? { pen: e.pen } : {}),
    ...(e.position !== undefined ? { position: e.position } : {}),
    ...(e.photoId ? { photoId: e.photoId } : {}),
    ...(e.vetName ? { vetName: e.vetName } : {}),
  }));
}

/** Locurile ocupate de comandă în lot (ordinea comenzilor active, 40 / țarc): [început, sfârșit). */
export function orderSeatRange(order: Pick<Preorder, "id">, lot: Pick<Lot, "code">, lotOrders: Pick<Preorder, "id" | "lotCode" | "status" | "createdAt" | "birds">[]) {
  const live = lotOrders.filter((p) => p.lotCode === lot.code && p.status !== "anulata").sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  let before = 0;
  let mine = 0;
  for (const p of live) {
    if (p.id === order.id) {
      mine = p.birds;
      break;
    }
    before += p.birds;
  }
  const total = live.reduce((s, p) => s + p.birds, 0);
  return { start: before, end: before + mine, total };
}

const overlap = (a0: number, a1: number, b0: number, b1: number) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));

export interface MortalityView {
  /** Pierderile notate în tot lotul. */
  lotDeaths: number;
  /** Puii lotului (comenzi active). */
  lotBirds: number;
  lotPct: number;
  /** Efectul estimat pe comanda proprie (pui), proporțional cu puii proprii din fiecare țarc. */
  orderEffect: number;
  orderBirds: number;
}

/**
 * Mortalitatea reală a lotului și efectul pe comandă. Pierderile pe un țarc se împart proporțional cu puii comenzii din
 * acel țarc; pierderile fără țarc (tot lotul) se împart proporțional cu puii comenzii din lot. Rezultat estimativ,
 * rotunjit la o zecimală; nu dezvăluie alte comenzi.
 */
export function mortalityView(entries: GrowthEntry[], range: { start: number; end: number; total: number }, penSize = GROWTH.birdsPerPen): MortalityView {
  const deaths = entries.filter((e) => e.type === "mortalitate" && (e.count ?? 0) > 0);
  const orderBirds = range.end - range.start;
  let effect = 0;
  for (const e of deaths) {
    const n = e.count ?? 0;
    if (e.pen && e.pen > 0) {
      const p0 = (e.pen - 1) * penSize;
      const p1 = Math.min(e.pen * penSize, range.total);
      const penBirds = Math.max(0, p1 - p0);
      if (penBirds > 0) effect += (n * overlap(range.start, range.end, p0, p1)) / penBirds;
    } else if (range.total > 0) {
      effect += (n * orderBirds) / range.total;
    }
  }
  const lotDeaths = deaths.reduce((s, e) => s + (e.count ?? 0), 0);
  return {
    lotDeaths,
    lotBirds: range.total,
    lotPct: range.total ? Math.round((lotDeaths / range.total) * 1000) / 10 : 0,
    orderEffect: Math.round(Math.min(effect, orderBirds) * 10) / 10,
    orderBirds,
  };
}

/** Furajul, fără costuri: tipul declarat al lotului și câte hrăniri s-au notat. */
export function feedView(lot: Pick<Lot, "feed">, entries: GrowthEntry[]) {
  return { type: lot.feed || "nedeclarat", feedings: entries.filter((e) => e.type === "hranire").length };
}
