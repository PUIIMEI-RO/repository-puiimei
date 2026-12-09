/**
 * G07 (CP-GC01 §6): capacitățile distincte, pur. Teoretică = floor(suprafață × densitate maximă / greutate vie la
 * maturitate) (fără împărțire la zero); operațională = minimul dintre limitele cunoscute (aprobată, țarcuri, resurse
 * comune); comercială = sloturi neangajate după rezerva biologică, comenzi și blocări — niciodată negativă. Valorile
 * lipsă rămân „necunoscut” (null), nu 0. Densitatea maximă (22 kg viu / m²) e limita internă din CP-GC01.
 */
export const CAPACITY_POLICY = { id: "G07-CAPACITATE", version: "2026-12-09", maxLiveKgPerM2: 22 } as const;

export function theoreticalCapacity(usableM2: number | null | undefined, matureLiveKg: number | null | undefined, maxLiveKgPerM2: number = CAPACITY_POLICY.maxLiveKgPerM2): number | null {
  if (!(usableM2 && usableM2 > 0) || !(matureLiveKg && matureLiveKg > 0) || !(maxLiveKgPerM2 > 0)) return null;
  return Math.floor((usableM2 * maxLiveKgPerM2) / matureLiveKg);
}

/** Minimul limitelor cunoscute; null dacă nu e cunoscută niciuna. */
export function operationalCapacity(limits: (number | null | undefined)[]): number | null {
  const known = limits.filter((x): x is number => typeof x === "number" && Number.isFinite(x));
  return known.length ? Math.max(0, Math.min(...known)) : null;
}

export function commercialCapacity(input: { operational: number | null; committed: number; holds: number; biologicalReserve?: number }): number | null {
  if (input.operational === null) return null;
  return Math.max(0, input.operational - input.committed - input.holds - (input.biologicalReserve ?? 0));
}
