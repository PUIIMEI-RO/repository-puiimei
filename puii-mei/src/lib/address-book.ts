/**
 * C08 · agenda de adrese a clientului (GC08-18), pur. Adresele sunt versionate: o modificare adaugă o versiune nouă,
 * nu o rescrie; o adresă nefolosită se arhivează, nu se șterge. Comenzile își păstrează adresa din contract (snapshot):
 * schimbarea din agendă NU mută automat o comandă. La fiecare versiune nouă se reevaluează GEO-80 (80 km geodezic)
 * față de gospodăriile comenzilor active, ca titularul să vadă din timp dacă adresa nouă ar fi eligibilă.
 */
import { evaluateGeo, validPoint, type GeoDecision, type GeoPoint } from "./geo-eligibility.ts";

export interface AddressVersion {
  v: number;
  at: string;
  text: string;
  note?: string;
  /** Pinul de pe hartă; fără el, eligibilitatea e „nedeterminat” (fail closed). */
  location: GeoPoint | null;
}

export interface SavedAddress {
  id: string;
  label: string;
  versions: AddressVersion[];
  isDefault?: boolean;
  archivedAt?: string;
}

export interface AddressInput {
  label: string;
  text: string;
  note?: string;
  lat?: string | number | null;
  lng?: string | number | null;
}

export const MAX_ADDRESSES = 10;

export const currentVersion = (a: SavedAddress) => a.versions[a.versions.length - 1];
export const activeAddresses = (book: SavedAddress[]) => book.filter((a) => !a.archivedAt);

function clean(input: AddressInput): { label: string; text: string; note?: string; location: GeoPoint | null } {
  const label = input.label.trim().replace(/\s+/g, " ");
  const text = input.text.trim().replace(/\s+/g, " ");
  const note = input.note?.trim().replace(/\s+/g, " ") || undefined;
  if (label.length < 1 || label.length > 40) throw new Error("Dă adresei un nume scurt (ex. „Acasă”), până la 40 de caractere.");
  if (text.length < 5 || text.length > 300) throw new Error("Scrie adresa completă (5–300 de caractere).");
  if (note && note.length > 300) throw new Error("Reperele au cel mult 300 de caractere.");
  const lat = input.lat === "" || input.lat == null ? NaN : Number(input.lat);
  const lng = input.lng === "" || input.lng == null ? NaN : Number(input.lng);
  const point = { lat, lng };
  return { label, text, note, location: validPoint(point) ? point : null };
}

/**
 * Adaugă o adresă nouă (`id` nou) sau o versiune nouă a uneia existente. Versiunile vechi rămân neschimbate; dacă nimic
 * nu s-a schimbat, agenda rămâne la fel. Prima adresă activă devine implicită.
 */
export function saveAddress(book: SavedAddress[], id: string, input: AddressInput, at: string, makeDefault = false): SavedAddress[] {
  const c = clean(input);
  const existing = book.find((a) => a.id === id);
  let next: SavedAddress[];
  if (!existing) {
    if (activeAddresses(book).length >= MAX_ADDRESSES) throw new Error(`Poți păstra cel mult ${MAX_ADDRESSES} adrese.`);
    next = [...book, { id, label: c.label, versions: [{ v: 1, at, text: c.text, ...(c.note ? { note: c.note } : {}), location: c.location }] }];
  } else {
    if (existing.archivedAt) throw new Error("Adresa e arhivată.");
    const cur = currentVersion(existing);
    const same = cur.text === c.text && (cur.note ?? undefined) === c.note && JSON.stringify(cur.location) === JSON.stringify(c.location);
    next = book.map((a) =>
      a.id !== id ? a : { ...a, label: c.label, versions: same ? a.versions : [...a.versions, { v: cur.v + 1, at, text: c.text, ...(c.note ? { note: c.note } : {}), location: c.location }] },
    );
  }
  const hasDefault = activeAddresses(next).some((a) => a.isDefault);
  return makeDefault || !hasDefault ? next.map((a) => ({ ...a, isDefault: a.id === id })) : next;
}

/** Arhivează (nu șterge): istoricul și comenzile care o folosesc rămân. Implicita trece la prima adresă activă rămasă. */
export function archiveAddress(book: SavedAddress[], id: string, at: string): SavedAddress[] {
  if (!book.some((a) => a.id === id && !a.archivedAt)) throw new Error("Adresa nu există.");
  const next = book.map((a) => (a.id === id ? { ...a, archivedAt: at, isDefault: false } : a));
  const first = activeAddresses(next)[0];
  return first && !activeAddresses(next).some((a) => a.isDefault) ? next.map((a) => ({ ...a, isDefault: a.id === first.id })) : next;
}

export interface ActiveOrderGeo {
  number: string;
  pickup: boolean;
  farmName: string;
  farm: GeoPoint | null | undefined;
}

/**
 * Reevaluarea GEO-80 a versiunii curente față de gospodăriile comenzilor active. Informativ: comanda păstrează adresa
 * din contract; mutarea ei pe adresa nouă e o modificare de contract (C02), nu se face automat.
 */
export function geoReview(a: SavedAddress, orders: ActiveOrderGeo[]): { number: string; farmName: string; decision: GeoDecision }[] {
  const dest = currentVersion(a).location;
  return orders.filter((o) => !o.pickup).map((o) => ({ number: o.number, farmName: o.farmName, decision: evaluateGeo({ farm: o.farm, destination: dest }) }));
}

/** E-mail nou: format simplu și diferit de cel actual. */
export function validNewEmail(current: string, raw: string): string {
  const email = raw.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) throw new Error("Adresa de e-mail nu e validă.");
  if (email === current.trim().toLowerCase()) throw new Error("E aceeași adresă ca acum.");
  return email;
}
