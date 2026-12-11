/**
 * ECO-MORT (CP-GC01 §8, GC-10 / GC-11), pur, în bani (întregi). Mortalitatea estimată intră în calculul AVANSULUI ca
 * rezervă temporară; nu majorează prețul / kg și nici suma finală pentru aceeași cantitate. Rezerva nu e taxă, nu e
 * venit al companiei, nu se reportează: la decontarea finală se închide la 0. Totalul final = kg livrate × preț
 * contractual (+ doar componente aprobate contractual). Avansul se creditează O SINGURĂ dată. NU există rambursare
 * (fondator, 09.12 și 10.12.2026): avansul nu poate depăși suma finală, diferențele se scad din restul de plată; un
 * avans peste total (`refundBani` > 0) e o anomalie de date de verificat în Admin, nu o restituire. Costul efectiv al mortalității afectează
 * economia gospodăriei, înregistrat o singură dată.
 *
 * Rata rezervei: cât să acopere mortalitatea reală. Versiunea 2026-12-09 acoperea 5%; versiunea 2026-12-12 (fondator:
 * „ajustează”) acoperă 11%, mortalitatea măsurată în seriile reale 2026 (10–11%, docs/architecture/DATE-REALE-SERII-2026.md).
 * Ca să rămână puii comandați după o pierdere de p%, se cumpără și se hrănesc N / (1 − p) pui, deci rezerva = necesar ×
 * p / (100 − p) = 11/89 ≈ 12,36%. Se
 * aplică la prețul puilor de o zi și al furajului (avansul). Politica e versionată; o politică „nedecisă” întoarce
 * explicit „indisponibil”.
 */
export const MORTALITY_POLICY: MortalityPolicy = { id: "ECO-MORT", version: "2026-12-12", status: "aprobata", coveredMortalityPct: 11 };
export type MortalityPolicy = { id: string; version: string; status: "nedecisa" | "aprobata"; coveredMortalityPct: number | null };

/** Istoricul versiunilor ECO-MORT: un contract / o comandă arată procentul în vigoare la data lor (fără retroactivitate). */
export const MORTALITY_HISTORY: readonly MortalityPolicy[] = [
  { id: "ECO-MORT", version: "2026-12-09", status: "aprobata", coveredMortalityPct: 5 },
  MORTALITY_POLICY,
];

/** Politica în vigoare la o dată (AAAA-LL-ZZ…); înainte de prima versiune: prima versiune. */
export function mortalityPolicyAt(at: string): MortalityPolicy {
  const day = at.slice(0, 10);
  return [...MORTALITY_HISTORY].reverse().find((p) => p.version <= day) ?? MORTALITY_HISTORY[0];
}

export type Unavailable = { state: "indisponibil"; reason: string };
const unavailable = (reason: string): Unavailable => ({ state: "indisponibil", reason });

/** Rezerva pentru o sumă (în bani sau lei), ca să acopere mortalitatea politicii: suma × p / (100 − p). */
export function reserveFor(amount: number, policy: MortalityPolicy = MORTALITY_POLICY): number {
  const p = policy.status === "aprobata" ? policy.coveredMortalityPct ?? 0 : 0;
  if (p <= 0 || p >= 100) return 0;
  return (amount * p) / (100 - p);
}

/** Rezerva calculată din politică (doar dacă e aprobată și are procent). Altfel: decizie explicită „indisponibil”. */
export function reserveFromPolicy(productionNeedBani: number, policy: MortalityPolicy = MORTALITY_POLICY): { state: "calculat"; reserveBani: number; policy: string } | Unavailable {
  if (policy.status !== "aprobata" || !policy.coveredMortalityPct) return unavailable("Procentul rezervei pentru mortalitate nu e aprobat (ECO-MORT).");
  if (!Number.isInteger(productionNeedBani) || productionNeedBani < 0) return unavailable("Necesarul de producție lipsește.");
  return { state: "calculat", reserveBani: Math.round(reserveFor(productionNeedBani, policy)), policy: `${policy.id}@${policy.version}` };
}

/** Avansul = necesar de producție + rezerva temporară (stabilită explicit sau din politica aprobată). */
export function advanceTotal(productionNeedBani: number, reserveBani: number): number {
  if (![productionNeedBani, reserveBani].every((n) => Number.isInteger(n) && n >= 0)) throw new Error("Sume invalide.");
  return productionNeedBani + reserveBani;
}

/** Evenimentele rezervei unei comenzi (registru doar cu adăugare). */
export type ReserveEvent =
  | { kind: "constituita"; bani: number; at: string }
  | { kind: "utilizata"; costId: string; bani: number; at: string; note?: string }
  | { kind: "inchisa"; at: string };

export interface ReserveState {
  constituted: number;
  used: number;
  /** Costul efectiv peste rezervă: rămâne în economia gospodăriei, nu se cere clientului. */
  uncovered: number;
  available: number;
  closed: boolean;
}

/** Starea rezervei. Același cost (costId) nu se numără de două ori; rezerva nu devine negativă. */
export function reserveState(events: ReserveEvent[]): ReserveState {
  let constituted = 0, used = 0, uncovered = 0, closed = false;
  const seen = new Set<string>();
  for (const e of events) {
    if (e.kind === "constituita") constituted += e.bani;
    else if (e.kind === "utilizata") {
      if (seen.has(e.costId)) continue; // fără dublare: costul se înregistrează o singură dată
      seen.add(e.costId);
      const room = Math.max(0, constituted - used);
      used += Math.min(room, e.bani);
      uncovered += Math.max(0, e.bani - room);
    } else closed = true;
  }
  return { constituted, used, uncovered, available: closed ? 0 : Math.max(0, constituted - used), closed };
}

export interface FinalSettlement {
  /** kg livrate × preț contractual (+ componente aprobate). Fără supliment de mortalitate. */
  totalBani: number;
  advanceCreditedBani: number;
  /** De plătit de client după avans (≥ 0). */
  toPayBani: number;
  /** Avans peste total (≥ 0): anomalie de date de verificat în Admin, NU restituire (nu există rambursare). */
  refundBani: number;
  /** Rezerva după decontare: întotdeauna 0, fără reportare. */
  reserveClosingBani: 0;
  reserve: ReserveState;
}

/**
 * Decontarea finală a unei comenzi. Suma de plată NU depinde de cât s-a folosit din rezervă (GC-10): rezerva e parte
 * din avans, iar avansul se creditează o singură dată.
 */
export function finalSettlement(input: { deliveredGrams: number; priceBaniPerKg: number; approvedExtrasBani?: number; advanceBani: number; reserveEvents: ReserveEvent[] }): FinalSettlement {
  const { deliveredGrams, priceBaniPerKg, advanceBani } = input;
  if (![deliveredGrams, priceBaniPerKg, advanceBani].every((n) => Number.isInteger(n) && n >= 0)) throw new Error("Sume invalide.");
  const totalBani = Math.round((deliveredGrams * priceBaniPerKg) / 1000) + (input.approvedExtrasBani ?? 0);
  const reserve = reserveState([...input.reserveEvents, { kind: "inchisa", at: "decontare" }]);
  return {
    totalBani,
    advanceCreditedBani: advanceBani,
    toPayBani: Math.max(0, totalBani - advanceBani),
    refundBani: Math.max(0, advanceBani - totalBani),
    reserveClosingBani: 0,
    reserve,
  };
}

/**
 * GC-11: compensarea unui deficit de pui (mortalitate) din alte loturi eligibile, în ordinea dată (ex. cele mai
 * apropiate / mai devreme), parțial dacă e nevoie. Prețul rămâne cel contractat; clientul trebuie să fi acceptat
 * versiunea curentă a informării, altfel nimic nu se alocă (decizie explicită). Fiecare parte rămâne trasabilă pe lot.
 */
export const COMPENSATION_DISCLOSURE = { version: "2026-12-09", text: "Dacă puii comandați se pierd în creștere, compania poate completa comanda din alte loturi eligibile, la același preț / kg, eventual în livrări separate. Nu se percepe niciun supliment pentru mortalitate." } as const;

export function compensate(input: { deficitBirds: number; contractPriceBaniPerKg: number; lots: { lotCode: string; free: number }[]; acceptedDisclosureVersion?: string | null }):
  | { state: "alocat"; parts: { lotCode: string; birds: number; priceBaniPerKg: number }[]; remainingDeficit: number; disclosure: string }
  | Unavailable {
  if (input.acceptedDisclosureVersion !== COMPENSATION_DISCLOSURE.version) return unavailable("Clientul nu a acceptat informarea curentă despre compensare.");
  if (!Number.isInteger(input.deficitBirds) || input.deficitBirds < 0) return unavailable("Deficit invalid.");
  let left = input.deficitBirds;
  const parts: { lotCode: string; birds: number; priceBaniPerKg: number }[] = [];
  for (const l of input.lots) {
    if (left <= 0) break;
    const take = Math.max(0, Math.min(left, Math.floor(l.free)));
    if (take > 0) {
      parts.push({ lotCode: l.lotCode, birds: take, priceBaniPerKg: input.contractPriceBaniPerKg });
      left -= take;
    }
  }
  return { state: "alocat", parts, remainingDeficit: left, disclosure: COMPENSATION_DISCLOSURE.version };
}
