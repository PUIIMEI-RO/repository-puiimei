import type { Lot, Preorder } from "./domain";
import { evaluateGeo, type GeoDecision } from "./geo-eligibility.ts";

/**
 * Adresa de livrare unică (decizia fondatorului, 13.12.2026): „O singură adresă de livrare, cea introdusă la
 * precomandă. Se poate schimba înainte de sacrificare, dar în aceleași condiții de km.”
 * - adresa e a comenzii (nu o agendă în cont);
 * - se schimbă doar înainte de ziua de sacrificare a lotului (pornire + durata creșterii) și cât comanda nu e livrată,
 *   anulată sau în livrare;
 * - adresa nouă trebuie să fie în limita GEO-80 față de gospodăria lotului (aceeași regulă ca la alocare);
 * - zona de livrare (și tariful ei) rămâne cea din comandă. Ridicarea personală nu are adresă.
 */
export type AddressChangeInput = { address: string; addressNote?: string; location: { lat: number; lng: number } | null };
export type AddressChangeCheck = { ok: true; geo: GeoDecision | null } | { ok: false; error: string };
export interface AddressChange { at: string; by: string; from: string; to: string; geo?: string }

/** Ziua sacrificării lotului: pornirea + durata creșterii (aceeași socoteală ca `startOf` / `addDays` din lots.ts). */
export const slaughterDate = (lot: Pick<Lot, "startDate" | "growthDays">) => new Date(new Date(`${lot.startDate}T00:00:00`).getTime() + lot.growthDays * 86_400_000);

/** Se mai poate schimba adresa? (fără verificarea km, care cere adresa nouă) */
export function canChangeAddress(order: Pick<Preorder, "status" | "zoneId">, lot: Lot | null, now = new Date(), pickupZoneId = "ridicare-personala"): { ok: true } | { ok: false; error: string } {
  if (order.zoneId === pickupZoneId) return { ok: false, error: "Comanda e cu ridicare personală: nu are adresă de livrare." };
  if (order.status === "livrata" || order.status === "anulata" || order.status === "in-livrare") return { ok: false, error: "Comanda nu mai poate fi modificată (livrată, anulată sau în livrare)." };
  if (lot && now.getTime() >= slaughterDate(lot).getTime()) return { ok: false, error: "Adresa se poate schimba doar înainte de sacrificare." };
  return { ok: true };
}

/** Verifică adresa nouă: text, pin pe hartă și limita de km față de gospodăria lotului (dacă lotul e alocat). */
export function checkAddressChange(
  order: Pick<Preorder, "status" | "zoneId">,
  lot: Lot | null,
  farmCoordinates: unknown,
  input: AddressChangeInput,
  now = new Date(),
): AddressChangeCheck {
  const can = canChangeAddress(order, lot, now);
  if (!can.ok) return can;
  if (input.address.trim().length < 5) return { ok: false, error: "Scrie adresa completă (cel puțin 5 caractere)." };
  if (!input.location) return { ok: false, error: "Pune pinul pe hartă, pe locul exact al livrării." };
  if (!lot) return { ok: true, geo: null }; // fără lot alocat, limita se verifică la alocare (ca la precomandă)
  const geo = evaluateGeo({ farm: farmCoordinates, destination: input.location });
  if (geo.status === "peste-limita") return { ok: false, error: `Adresa nouă e la ${geo.distanceKm} km de gospodărie; limita e aceeași ca la precomandă (${geo.reason}).` };
  if (geo.status !== "eligibil") return { ok: false, error: `Distanța față de gospodărie nu se poate verifica: ${geo.reason}.` };
  return { ok: true, geo };
}
