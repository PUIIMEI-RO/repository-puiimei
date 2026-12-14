import type { Lot, Preorder } from "./domain";

/**
 * Anularea comenzii (decizia fondatorului, 13.12.2026), verbatim: „O comandă se poate anula simplu până la umplerea unui
 * țarc și cumpărarea de pui de o zi și furajele necesare. După ce țarcul intră în producție se notifică dorința de
 * anulare și se anulează dacă altcineva preia precomanda, caz în care se poate rambursa avansul, altfel avansul se
 * pierde (clientul este informat la precomandă și în contractul cu gospodăria).”
 *
 * - „libera”: niciunul dintre țarcurile comenzii nu a pornit (puii și furajul se cumpără la pornirea țarcului);
 * - „doar-preluare”: țarcul comenzii e în producție → clientul cere anularea; ea se face doar dacă altă precomandă preia
 *   locurile (avansul se rambursează, de gospodărie, direct clientului); dacă la sacrificare nu a preluat-o nimeni,
 *   comanda se anulează și avansul se pierde;
 * - „inchisa”: livrată, anulată sau în livrare.
 * ECORATE nu primește și nu returnează bani: avansul e în contul gospodăriei.
 */
export const CANCEL_POLICY = { id: "ANULARE-01", version: "2026-12-14" } as const;

/** Textul pe care clientul îl vede la precomandă și în contract. */
export const CANCEL_DISCLOSURE =
  "Poți anula comanda gratuit până când țarcul tău intră în producție (se umple cu pui de o zi și se cumpără furajele). " +
  "După aceea poți cere anularea: ea se face doar dacă altcineva preia precomanda, caz în care gospodăria îți rambursează avansul. " +
  "Dacă nu o preia nimeni până la sacrificare, comanda se anulează și avansul se pierde.";

export type CancelPhase = "libera" | "doar-preluare" | "inchisa";
export type CancelOutcome = "libera" | "preluata" | "avans-pierdut";
export interface CancelRequest { at: string; by: string; reason?: string; status: "in-asteptare" | "retrasa" | "preluata" | "expirata"; closedAt?: string; takenBy?: string }
export interface Cancellation { at: string; outcome: CancelOutcome; by: string; policy: string; advance: "nimic-de-returnat" | "de-rambursat" | "pierdut"; takenBy?: string }

/** Țarcul comenzii a intrat în producție? (cel puțin unul dintre țarcurile ei a pornit) */
export function productionStarted(lot: Pick<Lot, "penStarts"> | null, pens: number[]): boolean {
  if (!lot?.penStarts?.length) return false;
  const started = new Set(lot.penStarts.map((s) => s.n));
  return pens.some((n) => started.has(n));
}

export function cancelPhase(order: Pick<Preorder, "status">, lot: Pick<Lot, "penStarts"> | null, pens: number[]): CancelPhase {
  if (order.status === "livrata" || order.status === "anulata" || order.status === "in-livrare") return "inchisa";
  return productionStarted(lot, pens) ? "doar-preluare" : "libera";
}

/** Avansul plătit sau declarat (altfel nu e nimic de returnat). */
export const advancePaid = (order: Pick<Preorder, "feedPayment">) => (order.feedPayment?.status ?? "de-platit") !== "de-platit";

/**
 * Cine poate prelua o comandă cu cerere de anulare: altă precomandă activă, fără lot, cu cel mult atâția pui (locurile
 * rămase libere se eliberează). Distanța (GEO-80) se verifică pe server, față de gospodăria lotului.
 */
export function takeoverError(original: Pick<Preorder, "id" | "birds" | "lotCode"> & { cancelRequest?: CancelRequest }, taker: Pick<Preorder, "id" | "birds" | "lotCode" | "status">): string | null {
  if (original.cancelRequest?.status !== "in-asteptare") return "Comanda nu are o cerere de anulare în așteptare.";
  if (!original.lotCode) return "Comanda nu are lot.";
  if (taker.id === original.id) return "Comanda nu se poate prelua pe ea însăși.";
  if (taker.status === "anulata" || taker.status === "livrata" || taker.status === "in-livrare") return "Precomanda care preia nu e activă.";
  if (taker.lotCode) return "Precomanda care preia are deja un lot.";
  if (taker.birds > original.birds) return `Precomanda care preia are ${taker.birds} pui; comanda anulată are doar ${original.birds}.`;
  return null;
}
