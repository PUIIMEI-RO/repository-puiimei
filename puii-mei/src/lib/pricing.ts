import { MORTALITY_POLICY, reserveFor } from "./mortality-reserve.ts";
import { PROPOSED_FEED_SCHEMA, feedKgPerBird } from "./feed-supply.ts";
import type { DeliveryZone, PriceEstimate } from "./domain";

/**
 * Parametri comerciali pentru estimarea prețului.
 * Prețul final se confirmă la cântărirea fiecărui pui după sacrificare.
 */
/** Modelul de creștere: pui pășunați, ~60 de zile (ciclu planificat, CP-GC01) (vezi docs/plan-platforma.md §1b). */
const CARCASS_WEIGHT_KG = 4.8; // greutatea medie a puiului curățat (gata de gătit) (pe care se calculează prețul)
const CARCASS_YIELD = 0.7; // puiul curățat ≈ 70% din greutatea în viu
const FEED_CONVERSION = 0.7; // ~70% din hrană se transformă în greutate (asimilare)
/** Prețul implicit pe kg de pui curățat (lei); prețul real al sezonului se setează direct în Admin › Prețuri. */
const DEFAULT_PRICE_PER_KG = 36;

const round1 = (n: number) => Math.round(n * 10) / 10;

export const pricing = {
  /** Greutatea în viu la sacrificare = curățat / 70%. */
  liveWeightKg: round1(CARCASS_WEIGHT_KG / CARCASS_YIELD),
  carcassYield: CARCASS_YIELD,
  feedConversion: FEED_CONVERSION,
  /** Prețul pe kg de carcasă pentru client (implicit; cel curent vine din Admin › Prețuri). */
  pricePerKg: DEFAULT_PRICE_PER_KG,
  /** Greutatea estimată a puiului curățat (gata de gătit), pe care se calculează prețul. */
  avgWeightKg: CARCASS_WEIGHT_KG,
  /**
   * Furajul pe pui, implicit (kg): din schema de furaje propusă (FURAJ-60 + fereastra de sacrificare = 8,65 kg).
   * Valoarea curentă vine din schema din MASTER (`server/formulas.ts`), transmisă la `feedAdvance` și la afișări.
   * Până la 14.12.2026 era greutatea în viu / asimilare (~9,8 kg), nealiniată cu schema.
   */
  feedKgPerBird: feedKgPerBird(PROPOSED_FEED_SCHEMA),
  /** Preț orientativ al furajului (lei / kg); fiecare gospodărie își poate seta prețul ei. */
  feedPricePerKg: 3.5,
  /** Preț orientativ al puiului de o zi (lei / pui); fiecare gospodărie își poate seta prețul ei. */
  chickPrice: 7,
  minBirds: 2,
  /** Comenzile mari (pentru congelator) se pot împărți automat în mai multe gospodării. */
  maxBirds: 400,
  presets: [4, 8, 12, 20],
  /** Peste acest prag de produs, livrarea devine gratuită. */
  /** Pragul de livrare gratuită; 0 = fără livrare gratuită (decizie 22 nov. 2026). Se schimbă din Admin → Zone. */
  freeDeliveryFrom: 0,
} as const;

/** Doar pentru istoricul vechi al prețurilor (până la 13.12.2026): piață × (1 + adaos%). */
export const clientPricePerKg = (marketPricePerKg: number, markupPct: number) =>
  Math.round(marketPricePerKg * (1 + markupPct / 100) * 100) / 100;

/** `pricePerKg`: prețul curent setat din admin (implicit cel din cod). */
export function estimatePrice(
  birds: number,
  zone?: DeliveryZone | null,
  pricePerKg: number = pricing.pricePerKg,
  freeDeliveryFrom: number = pricing.freeDeliveryFrom,
): PriceEstimate {
  const safeBirds = Math.max(0, Math.floor(birds));
  const estimatedKg = round(safeBirds * pricing.avgWeightKg, 1);
  const productValue = round(estimatedKg * pricePerKg, 2);
  const deliveryFee =
    !zone || (freeDeliveryFrom > 0 && productValue >= freeDeliveryFrom) ? 0 : zone.fee;
  return {
    birds: safeBirds,
    avgWeightKg: pricing.avgWeightKg,
    pricePerKg,
    estimatedKg,
    productValue,
    deliveryFee,
    total: round(productValue + deliveryFee, 2),
  };
}

/**
 * Avansul (plătit acum, direct gospodăriei): puii de o zi + furajul din schema MASTER (`kgPerBird`, cu fereastra de
 * sacrificare inclusă).
 * Avansul NU e un cost în plus: se scade din prețul total, la livrare.
 */
export function feedAdvance(birds: number, pricePerKg: number = pricing.feedPricePerKg, chickPrice: number = pricing.chickPrice, kgPerBird: number = pricing.feedKgPerBird) {
  const n = Math.max(0, Math.floor(birds));
  const kg = round(n * kgPerBird, 3);
  const feedAmount = round(kg * pricePerKg, 2);
  const chickAmount = round(n * chickPrice, 2);
  // ECO-MORT (fondator, 09.12.2026; 12.12: 11%, mortalitatea reală): procent în plus la pui + furaj, cât să acopere mortalitatea. La final avansul
  // se recalculează din costurile reale, iar diferența se scade din restul de plată (C04, ADR-020).
  const reserveAmount = round(reserveFor(feedAmount + chickAmount), 2);
  return {
    birds: n, kg, pricePerKg, feedAmount, chickPrice, chickAmount, reserveAmount,
    reservePct: MORTALITY_POLICY.coveredMortalityPct ?? 0,
    amount: round(feedAmount + chickAmount + reserveAmount, 2),
  };
}

/** Împărțirea prețului: total estimat = avans (acum) + rest de plată la livrare. */
export function paymentSplit(total: number, advance: number) {
  return { total, advance, atDelivery: round(Math.max(0, total - advance), 2) };
}

export const feedPaymentLabels = {
  "de-platit": "De plătit",
  declarata: "Plătită de client (de verificat)",
  primita: "Primită",
} as const;

function round(n: number, decimals: number) {
  const f = 10 ** decimals;
  return Math.round(n * f) / f;
}
