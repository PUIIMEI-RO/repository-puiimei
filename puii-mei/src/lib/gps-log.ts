/**
 * GPS-LOG (CP-GC01 §9, GC-12): poziția curierului NU se urmărește continuu. Se salvează doar la ridicarea coletului
 * (QR), la fiecare predare și la o cerere autorizată în timpul transportului activ. Fiecare fix are oră, precizie, actor
 * și sursă. Afișarea distinge „proaspăt”, „ultim cunoscut (ora)” și „indisponibil” — nicio poziție simulată sau
 * extrapolată. Pragurile sunt politică versionată.
 */
export const POSITION_POLICY = { id: "GPS-LOG", version: "2026-12-09", freshMinutes: 5, requestTimeoutMinutes: 10 } as const;

export type FixSource = "pornire" | "incarcare" | "predare" | "cerere" | "final" | "prelungire";
export interface GpsFix {
  lat: number;
  lng: number;
  accuracy?: number;
  at: string;
  actor: string;
  source: FixSource;
}
export type FixState = { state: "proaspat"; fix: GpsFix; ageMinutes: number } | { state: "ultim-cunoscut"; fix: GpsFix; ageMinutes: number } | { state: "indisponibil" };

/** Coordonate reale și plauzibile (fără 0,0 implicit, fără valori nenumerice). */
export function validFix(p: { lat?: unknown; lng?: unknown }): boolean {
  const { lat, lng } = p;
  return typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !(lat === 0 && lng === 0);
}

const SOURCE_OF: Record<string, FixSource> = { pornire: "pornire", incarcare: "incarcare", predare: "predare", "pozitie-cerere": "cerere", final: "final", prelungire: "prelungire" };

/** Ultimul fix real din jurnalul turei (evenimentele cu coordonate), cel mai recent după oră. */
export function lastFix(events: { at: string; type: string; actor: string; lat?: number; lng?: number; accuracy?: number }[]): GpsFix | null {
  let best: GpsFix | null = null;
  for (const e of events) {
    if (!validFix(e) || !(e.type in SOURCE_OF)) continue;
    if (!best || e.at > best.at) best = { lat: e.lat!, lng: e.lng!, accuracy: e.accuracy, at: e.at, actor: e.actor, source: SOURCE_OF[e.type] };
  }
  return best;
}

export function fixState(fix: GpsFix | null, now: Date, policy = POSITION_POLICY): FixState {
  if (!fix) return { state: "indisponibil" };
  const ageMinutes = Math.max(0, Math.floor((now.getTime() - Date.parse(fix.at)) / 60_000));
  return ageMinutes <= policy.freshMinutes ? { state: "proaspat", fix, ageMinutes } : { state: "ultim-cunoscut", fix, ageMinutes };
}

export interface PositionRequest { id: string; at: string; by: string; answeredAt?: string; declinedAt?: string }
export type RequestState = "asteapta" | "raspuns" | "refuzat" | "expirat";

export function requestState(r: PositionRequest, now: Date, policy = POSITION_POLICY): RequestState {
  if (r.answeredAt) return "raspuns";
  if (r.declinedAt) return "refuzat";
  return now.getTime() - Date.parse(r.at) > policy.requestTimeoutMinutes * 60_000 ? "expirat" : "asteapta";
}

export const fixSourceLabels: Record<FixSource, string> = {
  pornire: "pornirea turei",
  incarcare: "ridicarea coletului",
  predare: "predarea coletului",
  cerere: "cerere autorizată",
  final: "încheierea turei",
  prelungire: "cererea de prelungire",
};
