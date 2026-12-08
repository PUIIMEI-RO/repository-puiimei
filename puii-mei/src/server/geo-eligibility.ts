import "server-only";
import type { Lot, Preorder } from "@/lib/domain";
import { evaluateGeo, type GeoDecision } from "@/lib/geo-eligibility";
import { farmRepository } from "./repositories/catalog";

/**
 * GEO-80 pe server (GC-09): decizia pentru o precomandă și lotul (gospodăria) în care ar intra. Sursa gospodăriei =
 * DOAR coordonatele ei exacte (fără localitate / județ aproximativ); destinația = pinul clientului validat; ridicarea
 * personală = gospodăria. Folosită la alocarea automată, împărțire, așteptare și alocarea manuală din Admin.
 */
export const pickupZoneId = "ridicare-personala";

export async function geoForLot(p: Pick<Preorder, "zoneId" | "location">, lot: Pick<Lot, "farmSlug">, cache?: Map<string, unknown>): Promise<GeoDecision> {
  const pickup = p.zoneId === pickupZoneId;
  let coords: unknown = cache?.get(lot.farmSlug);
  if (!pickup && coords === undefined) {
    const farm = await farmRepository.bySlug(lot.farmSlug, { includeInactive: true });
    coords = farm?.coordinates ?? null;
    cache?.set(lot.farmSlug, coords);
  }
  return evaluateGeo({ farm: coords, destination: p.location, pickup });
}

/** Loturile eligibile geodezic pentru precomandă (fail closed: „nedeterminat” și „peste-limita” sunt excluse). */
export async function geoEligibleLots<L extends Lot>(p: Pick<Preorder, "zoneId" | "location">, lots: L[]): Promise<{ lots: L[]; decisions: Map<string, GeoDecision> }> {
  const cache = new Map<string, unknown>();
  const decisions = new Map<string, GeoDecision>();
  const out: L[] = [];
  for (const l of lots) {
    const d = await geoForLot(p, l, cache);
    decisions.set(l.code, d);
    if (d.status === "eligibil") out.push(l);
  }
  return { lots: out, decisions };
}

export const geoRecord = (d: GeoDecision, farmSlug: string): NonNullable<Preorder["geo"]> => ({ ...d, farmSlug, at: new Date().toISOString() });
