/**
 * C04 (CP-GC08, GC08-06): decontarea PE LIVRARE. Pur, în bani (întregi), fără registru nou: completează ECO-MORT
 * (`mortality-reserve.ts`), care rămâne sursa pentru decontarea finală.
 *
 * Reguli:
 * - Valoarea unei livrări = grame livrate × preț contractual / kg (rotunjit la ban).
 * - Avansul se creditează PROPORȚIONAL cu puii livrați: creditul cumulat după livrarea k =
 *   ⌊avans × pui livrați cumulat / pui comandați⌋; creditul livrării = diferența față de creditul cumulat anterior.
 *   Așa suma creditelor nu depășește niciodată avansul și nu apar erori de rotunjire cumulate.
 * - Avansul se creditează O SINGURĂ dată în total: regularizarea finală creditează doar restul necreditat.
 * - Sold de plată per livrare ≥ 0. Fără sume de restituit (fondator, 09.12.2026): avansul nu depășește suma finală,
 *   diferențele se compensează în restul de plată; un credit peste valoare (`refundBani`) e o anomalie de verificat.
 * - Idempotent: aceeași livrare (deliveryId) nu se numără de două ori.
 */
export interface DeliveryInput {
  deliveryId: string;
  birds: number;
  grams: number;
}

export interface DeliveryLine {
  deliveryId: string;
  birds: number;
  grams: number;
  valueBani: number;
  advanceCreditBani: number;
  toPayBani: number;
  refundBani: number;
}

export interface FinalRegularization {
  totalValueBani: number;
  advanceBani: number;
  /** Partea din avans necreditată pe livrări (ex. pui nelivrați), creditată acum. */
  remainingCreditBani: number;
  /** Sold total după avans (≥ 0). `refundBani` > 0 = anomalie de date (avans peste valoare), nu restituire. */
  toPayBani: number;
  refundBani: number;
}

const isNat = (n: number) => Number.isInteger(n) && n >= 0;

export function settleDeliveries(input: {
  orderedBirds: number;
  priceBaniPerKg: number;
  advanceBani: number;
  deliveries: DeliveryInput[];
  /**
   * Livrarea care încheie comanda (cerința fondatorului, 09.12.2026): primește TOT restul de avans necreditat, ca
   * diferența să se scadă direct din restul de plată, nu să apară ca restituire ulterioară.
   */
  lastDeliveryId?: string;
}): { lines: DeliveryLine[]; creditedBani: number; deliveredBirds: number } {
  const { orderedBirds, priceBaniPerKg, advanceBani } = input;
  if (!Number.isInteger(orderedBirds) || orderedBirds <= 0) throw new Error("Numărul de pui comandați e invalid.");
  if (![priceBaniPerKg, advanceBani].every(isNat)) throw new Error("Sume invalide.");
  const seen = new Set<string>();
  const lines: DeliveryLine[] = [];
  let cumBirds = 0;
  let credited = 0;
  for (const d of input.deliveries) {
    if (seen.has(d.deliveryId)) continue; // idempotent
    if (!d.deliveryId || !isNat(d.birds) || !isNat(d.grams)) throw new Error("Livrare invalidă.");
    if (cumBirds + d.birds > orderedBirds) throw new Error("Livrările depășesc puii comandați.");
    seen.add(d.deliveryId);
    cumBirds += d.birds;
    const valueBani = Math.round((d.grams * priceBaniPerKg) / 1000);
    const cumCredit = d.deliveryId === input.lastDeliveryId ? advanceBani : Math.floor((advanceBani * cumBirds) / orderedBirds);
    const credit = cumCredit - credited;
    credited = cumCredit;
    lines.push({
      deliveryId: d.deliveryId,
      birds: d.birds,
      grams: d.grams,
      valueBani,
      advanceCreditBani: credit,
      toPayBani: Math.max(0, valueBani - credit),
      refundBani: Math.max(0, credit - valueBani),
    });
  }
  return { lines, creditedBani: credited, deliveredBirds: cumBirds };
}

/** Regularizarea finală: creditează restul de avans și compară totalul livrat cu avansul o singură dată. */
export function finalRegularization(input: Parameters<typeof settleDeliveries>[0]): FinalRegularization & { lines: DeliveryLine[] } {
  const { lines, creditedBani } = settleDeliveries(input);
  const totalValueBani = lines.reduce((s, l) => s + l.valueBani, 0);
  const paidOnDeliveries = lines.reduce((s, l) => s + l.toPayBani - l.refundBani, 0);
  const remainingCreditBani = input.advanceBani - creditedBani;
  // Total datorat după avans, minus ce s-a decontat deja pe livrări.
  const net = totalValueBani - input.advanceBani - paidOnDeliveries;
  return {
    lines,
    totalValueBani,
    advanceBani: input.advanceBani,
    remainingCreditBani,
    toPayBani: Math.max(0, net),
    refundBani: Math.max(0, -net),
  };
}

/**
 * Ce vede clientul / adminul pe comandă (o parte de comandă = un colet). Avansul se creditează doar dacă e confirmat
 * („primit”); altfel decontul arată avansul ca neconfirmat și creditul 0. Fără colet cântărit: doar estimare.
 */
export type OrderSettlementView =
  | { state: "estimat" }
  | {
      state: "pe-livrare" | "final";
      line: DeliveryLine;
      advanceConfirmed: boolean;
      final?: FinalRegularization;
    };

export function orderSettlementView(input: {
  orderedBirds: number;
  priceBaniPerKg: number;
  advanceBani: number;
  advanceConfirmed: boolean;
  parcel: { id: string; birds: number; weightGrams?: number; delivered: boolean } | null;
  /** Comanda e încheiată (livrată și confirmată): se face regularizarea finală. */
  closed: boolean;
}): OrderSettlementView {
  const p = input.parcel;
  if (!p || !p.weightGrams || !p.delivered) return { state: "estimat" };
  const args = {
    orderedBirds: input.orderedBirds,
    priceBaniPerKg: input.priceBaniPerKg,
    advanceBani: input.advanceConfirmed ? input.advanceBani : 0,
    deliveries: [{ deliveryId: p.id, birds: Math.min(p.birds, input.orderedBirds), grams: p.weightGrams }],
    // Un colet pe comandă (completările din alte loturi sunt comenzi separate): coletul încheie comanda.
    lastDeliveryId: p.id,
  };
  if (!input.closed) return { state: "pe-livrare", line: settleDeliveries(args).lines[0], advanceConfirmed: input.advanceConfirmed };
  const { lines, ...final } = finalRegularization(args);
  return { state: "final", line: lines[0], advanceConfirmed: input.advanceConfirmed, final };
}

/**
 * Avansul REAL al comenzii (cerința fondatorului, 09.12.2026). La început, clientul plătește puii de o zi și furajul
 * estimat, cu un procent în plus pentru mortalitate. La final se recalculează din costurile confirmate ale lotului:
 * - prețul puilor;
 * - furajul consumat (cantitatea exactă × prețul de achiziție);
 * - transportul puilor și al furajului.
 * Costul se împarte pe comenzi proporțional cu puii comandați. Diferența față de avansul plătit se scade din restul de
 * plată, deci plata finală rămâne totalul livrat − avansul plătit. Dacă avansul real depășește avansul plătit
 * (mortalitate peste procent), diferența NU se cere clientului (ECO-MORT): rămâne în economia gospodăriei.
 */
export type RealAdvance =
  | { state: "indisponibil"; reason: string }
  | { state: "calculat"; puiBani: number; furajBani: number; transportBani: number; realBani: number; paidBani: number; surplusBani: number; uncoveredBani: number };

export function realAdvance(input: { lotCostsBani: { pui?: number; furaj?: number; transport?: number }; lotOrderedBirds: number; orderBirds: number; paidBani: number }): RealAdvance {
  const { pui = 0, furaj = 0, transport = 0 } = input.lotCostsBani;
  if (!pui || !furaj) return { state: "indisponibil", reason: "Costurile lotului (pui și furaj) nu sunt încă toate confirmate." };
  if (!Number.isInteger(input.lotOrderedBirds) || input.lotOrderedBirds <= 0 || input.orderBirds <= 0 || input.orderBirds > input.lotOrderedBirds) {
    return { state: "indisponibil", reason: "Numărul de pui al lotului e invalid." };
  }
  const share = (v: number) => Math.round((v * input.orderBirds) / input.lotOrderedBirds);
  const puiBani = share(pui), furajBani = share(furaj), transportBani = share(transport);
  const realBani = puiBani + furajBani + transportBani;
  return {
    state: "calculat", puiBani, furajBani, transportBani, realBani, paidBani: input.paidBani,
    surplusBani: Math.max(0, input.paidBani - realBani),
    uncoveredBani: Math.max(0, realBani - input.paidBani),
  };
}
