import type { DeliveryZone, FarmPaymentDetails, FarmRecord, Lot, Preorder } from "./domain";

/**
 * C02 (CP-GC08, GC08-02 / GC08-04): contractul unei comenzi e o FOTOGRAFIE versionată, nu o pagină generată din datele
 * curente. Fiecare parte a unei comenzi (o gospodărie) are contractul ei. O versiune nouă se adaugă doar când se schimbă
 * ce s-a convenit (gospodăria, lotul, prețul, avansul, adresa); versiunile vechi rămân neschimbate (fără suprascriere).
 * Schimbarea gospodăriei pe o comandă deja alocată e o SUBSTITUIRE: cere motiv scris și anunțarea clientului.
 */
/** 2026-12-14: Art. 6 — anularea după regula fondatorului (liberă până la producție, apoi doar prin preluare). */
export const CONTRACT_TEMPLATE = { id: "CONTRACT-CRESTERE", version: "2026-12-14" } as const;

/** Exact câmpurile pe care le folosește textul contractului (ContractDocument). */
export interface ContractInputs {
  order: Pick<Preorder, "number" | "birds" | "createdAt" | "zoneId" | "compensationDisclosure"> & {
    customer: Pick<Preorder["customer"], "name" | "phone" | "email">;
    estimate: Pick<Preorder["estimate"], "pricePerKg" | "total" | "estimatedKg" | "deliveryFee">;
    feedPayment?: { amount?: number };
    address?: string;
  };
  lot: Pick<Lot, "code" | "growthDays"> | null;
  farm: (Pick<FarmRecord, "name" | "owner" | "village" | "county" | "veterinaryRegistration"> & { slug: string }) | null;
  payment: Pick<FarmPaymentDetails, "holder" | "iban" | "feedPricePerKg" | "chickPricePerBird"> | null;
  zone: Pick<DeliveryZone, "name"> | null;
  /** Furajul pe pui din schema MASTER la data versiunii (kg, cu fereastra de sacrificare). Lipsă = versiune dinainte de 14.12.2026. */
  feedKgPerBird?: number;
}

/** Furajul pe pui folosit de versiunile de contract înghețate înainte de 14.12.2026 (greutate în viu / asimilare). */
export const LEGACY_FEED_KG_PER_BIRD = 9.8;

export type ContractReason = "alocare" | "realocare" | "modificare";
export interface ContractVersion {
  version: number;
  at: string;
  by: string;
  reason: ContractReason;
  note?: string;
  template: string;
  /** SHA-256 al JSON-ului canonic al `inputs` (amprenta versiunii). */
  hash: string;
  inputs: ContractInputs;
}

const pickDefined = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;

export function contractInputs(order: Preorder, lot: Lot | null, farm: FarmRecord | null, payment: FarmPaymentDetails | null, zone: DeliveryZone | null, feedKgPerBird?: number): ContractInputs {
  return {
    order: pickDefined({
      number: order.number,
      birds: order.birds,
      createdAt: order.createdAt,
      zoneId: order.zoneId,
      compensationDisclosure: order.compensationDisclosure,
      customer: { name: order.customer.name, phone: order.customer.phone, email: order.customer.email },
      estimate: pickDefined({ pricePerKg: order.estimate.pricePerKg, total: order.estimate.total, estimatedKg: order.estimate.estimatedKg, deliveryFee: order.estimate.deliveryFee }),
      feedPayment: order.feedPayment?.amount !== undefined ? { amount: order.feedPayment.amount } : undefined,
      address: order.address || undefined,
    }),
    lot: lot ? { code: lot.code, growthDays: lot.growthDays } : null,
    farm: farm ? pickDefined({ slug: farm.slug, name: farm.name, owner: farm.owner, village: farm.village, county: farm.county, veterinaryRegistration: farm.veterinaryRegistration }) : null,
    payment: payment ? pickDefined({ holder: payment.holder, iban: payment.iban, feedPricePerKg: payment.feedPricePerKg, chickPricePerBird: payment.chickPricePerBird }) : null,
    zone: zone ? { name: zone.name } : null,
    ...(feedKgPerBird !== undefined ? { feedKgPerBird } : {}),
  };
}

/** JSON canonic (chei sortate, fără `undefined`): aceeași convenție → aceeași amprentă. */
export function canonicalJson(v: unknown): string {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(canonicalJson).join(",")}]`;
  const entries = Object.entries(v as Record<string, unknown>).filter(([, x]) => x !== undefined).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries.map(([k, x]) => `${JSON.stringify(k)}:${canonicalJson(x)}`).join(",")}}`;
}

/** Ce s-a schimbat între două convenții (pentru motivul versiunii și pentru client). */
export function contractChanges(prev: ContractInputs | null, next: ContractInputs): string[] {
  if (!prev) return [];
  const out: string[] = [];
  if (prev.farm?.slug !== next.farm?.slug) out.push("gospodăria");
  if (prev.lot?.code !== next.lot?.code) out.push("lotul");
  if (prev.order.birds !== next.order.birds) out.push("numărul de pui");
  if (prev.order.estimate.pricePerKg !== next.order.estimate.pricePerKg) out.push("prețul / kg");
  if (canonicalJson(prev.order.feedPayment) !== canonicalJson(next.order.feedPayment) || canonicalJson(prev.payment) !== canonicalJson(next.payment) || prev.feedKgPerBird !== next.feedKgPerBird) out.push("avansul / datele de plată");
  if (prev.order.address !== next.order.address || prev.zone?.name !== next.zone?.name) out.push("adresa de livrare");
  if (!out.length && canonicalJson(prev) !== canonicalJson(next)) out.push("alte date ale contractului");
  return out;
}

/**
 * Decizia pentru o nouă versiune. Întoarce null dacă nu s-a schimbat nimic (idempotent). Schimbarea gospodăriei pe o
 * comandă care avea deja un contract cere motiv scris (fără substituire silențioasă).
 */
export function nextVersion(
  versions: ContractVersion[] | undefined,
  inputs: ContractInputs,
  hash: string,
  meta: { at: string; by: string; reason: ContractReason; note?: string },
): { ok: true; version: ContractVersion | null; substitution: boolean; changes: string[] } | { ok: false; error: string } {
  const list = versions ?? [];
  const last = list.at(-1);
  if (last && last.hash === hash) return { ok: true, version: null, substitution: false, changes: [] };
  const changes = contractChanges(last?.inputs ?? null, inputs);
  const substitution = Boolean(last?.inputs.farm && last.inputs.farm.slug !== inputs.farm?.slug);
  if (substitution && (meta.note ?? "").trim().length < 10) {
    return { ok: false, error: "Schimbarea gospodăriei pe o comandă cu contract cere un motiv scris (minim 10 caractere); clientul e anunțat." };
  }
  const reason: ContractReason = substitution ? "realocare" : last ? (meta.reason === "alocare" ? "modificare" : meta.reason) : "alocare";
  return {
    ok: true,
    substitution,
    changes,
    version: { version: (last?.version ?? 0) + 1, at: meta.at, by: meta.by, reason, ...(meta.note?.trim() ? { note: meta.note.trim() } : {}), template: `${CONTRACT_TEMPLATE.id}@${CONTRACT_TEMPLATE.version}`, hash, inputs },
  };
}

/** Ce afișează pagina contractului: ultima versiune înghețată, altfel datele curente (comandă încă nealocată). */
export function contractProps(order: Preorder, live: ContractInputs): ContractInputs & { versions: ContractVersion[] } {
  const versions = order.contractVersions ?? [];
  return { ...(versions.at(-1)?.inputs ?? live), versions };
}
