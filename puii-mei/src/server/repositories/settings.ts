import "server-only";
import { store } from "@/server/db/store";
import { clientPricePerKg, pricing } from "@/lib/pricing";

const COLLECTION = "settings";
const PRICE_ID = "preturi";

export interface PriceChange {
  at: string;
  by: string;
  /** Prețul pe kg setat direct (fondator, 13.12.2026). */
  pricePerKg?: number;
  /** Doar în istoricul vechi (până la 13.12.2026): prețul pieței + adaosul. */
  marketPricePerKg?: number;
  markupPct?: number;
  /** Sezonul pentru care se fixează prețul (ex. „Iarna 2026–2027”). */
  season?: string;
  note?: string;
}

export interface PriceSettings {
  id: string;
  /**
   * Prețul pe kg pentru client, FIX pe sezon, setat direct, ca celelalte prețuri (fondator, 13.12.2026: prețul pieței
   * nu are legătură cu proiectul). Comenzile își păstrează prețul de la plasare.
   */
  pricePerKg?: number;
  /** Setările vechi (până la 13.12.2026): prețul se calcula din piață + adaos; folosite doar dacă lipsește `pricePerKg`. */
  marketPricePerKg?: number;
  markupPct?: number;
  season?: string;
  updatedAt?: string;
  updatedBy?: string;
  history: PriceChange[];
}

const defaults: PriceSettings = { id: PRICE_ID, pricePerKg: pricing.pricePerKg, history: [] };

/** Prețul pe kg dintr-o setare sau dintr-o intrare de istoric (nouă: direct; veche: piață + adaos). */
export const priceOf = (s: Pick<PriceSettings, "pricePerKg" | "marketPricePerKg" | "markupPct">) =>
  s.pricePerKg ?? (s.marketPricePerKg != null && s.markupPct != null ? clientPricePerKg(s.marketPricePerKg, s.markupPct) : pricing.pricePerKg);

/** Prețul fix al sezonului, setat direct din Admin › Prețuri. Comenzile își păstrează prețul. */
export const priceSettingsRepository = {
  async get(): Promise<PriceSettings & { pricePerKg: number }> {
    const s = (await store.get<PriceSettings>(COLLECTION, PRICE_ID)) ?? defaults;
    return { ...s, pricePerKg: priceOf(s) };
  },
  async save(change: PriceChange & { pricePerKg: number }) {
    const current = await store.get<PriceSettings>(COLLECTION, PRICE_ID);
    const patch = { pricePerKg: change.pricePerKg, season: change.season, updatedAt: change.at, updatedBy: change.by };
    if (!current) return store.append<PriceSettings>(COLLECTION, { ...defaults, ...patch, history: [change] });
    return store.update<PriceSettings>(COLLECTION, PRICE_ID, { ...patch, history: [change, ...current.history].slice(0, 50) });
  },
};

export const currentPricePerKg = async () => (await priceSettingsRepository.get()).pricePerKg;

const DELIVERY_ID = "livrare";
interface DeliverySettings {
  id: string;
  freeDeliveryFrom: number;
  updatedAt?: string;
  updatedBy?: string;
}

/** Pragul de livrare gratuită (lei, valoarea produselor); 0 = fără livrare gratuită. */
export const deliverySettingsRepository = {
  async get(): Promise<DeliverySettings> {
    return (await store.get<DeliverySettings>(COLLECTION, DELIVERY_ID)) ?? { id: DELIVERY_ID, freeDeliveryFrom: pricing.freeDeliveryFrom };
  },
  async save(freeDeliveryFrom: number, by: string) {
    const patch = { freeDeliveryFrom, updatedAt: new Date().toISOString(), updatedBy: by };
    if (await store.get(COLLECTION, DELIVERY_ID)) return store.update<DeliverySettings>(COLLECTION, DELIVERY_ID, patch);
    return store.append<DeliverySettings>(COLLECTION, { id: DELIVERY_ID, ...patch });
  },
};

/** Ce trebuie pentru calculul prețului unei comenzi noi. */
export async function currentPriceParams() {
  const [p, d] = await Promise.all([priceSettingsRepository.get(), deliverySettingsRepository.get()]);
  return { pricePerKg: p.pricePerKg, freeDeliveryFrom: d.freeDeliveryFrom };
}
