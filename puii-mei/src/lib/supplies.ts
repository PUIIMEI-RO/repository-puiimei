/**
 * Stocul gospodăriei pentru tot ce nu e furaj (după pasul 5): pui de o zi, așternut, materiale.
 * Intrările vin din recepția comenzilor de aprovizionare (pe mandat; cumpărătorul e gospodăria), ieșirile le declară
 * gospodarul (folosire, pierdere cu motiv). Stocul nu poate deveni negativ. Funcții pure, testate unitar.
 */
export const SUPPLY_ITEMS = {
  pui: { label: "Pui de o zi", unit: "buc" },
  asternut: { label: "Așternut", unit: "kg" },
  materiale: { label: "Materiale", unit: "buc" },
} as const;
export type SupplyItem = keyof typeof SUPPLY_ITEMS;

export type SupplyMoveKind = "intrare" | "folosire" | "pierdere";
export const SUPPLY_MOVE_LABEL: Record<SupplyMoveKind, string> = { intrare: "Intrare (recepție)", folosire: "Folosire", pierdere: "Pierdere" };

export const SUPPLY_LOSS_KINDS = {
  "mort-sosire": "Pui morți la sosire / în transport",
  deteriorat: "Deteriorat / umed / mucegăit",
  expirat: "Expirat",
  altul: "Alt motiv",
} as const;
export type SupplyLossKind = keyof typeof SUPPLY_LOSS_KINDS;

export interface SupplyMovement {
  id: string;
  farmSlug: string;
  item: SupplyItem;
  kind: SupplyMoveKind;
  /** În unitatea articolului (bucăți întregi sau kg cu o zecimală). */
  quantity: number;
  lotCode?: string;
  pen?: number;
  /** Intrările: comanda de aprovizionare și lotul furnizorului (trasabilitate). */
  poNumber?: string;
  supplierLot?: string;
  lossKind?: SupplyLossKind;
  note?: string;
  at: string;
  by: string;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export interface SupplyStock {
  item: SupplyItem;
  received: number;
  used: number;
  lost: number;
  stock: number;
  losses: Partial<Record<SupplyLossKind, number>>;
}

/** Stocul pe articol (toate articolele, și cele fără mișcări). */
export function supplyStock(moves: Pick<SupplyMovement, "item" | "kind" | "quantity" | "lossKind">[]): SupplyStock[] {
  return (Object.keys(SUPPLY_ITEMS) as SupplyItem[]).map((item) => {
    const mine = moves.filter((m) => m.item === item);
    const sum = (k: SupplyMoveKind) => round1(mine.filter((m) => m.kind === k).reduce((t, m) => t + m.quantity, 0));
    const losses: Partial<Record<SupplyLossKind, number>> = {};
    for (const m of mine) if (m.kind === "pierdere" && m.lossKind) losses[m.lossKind] = round1((losses[m.lossKind] ?? 0) + m.quantity);
    const received = sum("intrare");
    const used = sum("folosire");
    const lost = sum("pierdere");
    return { item, received, used, lost, stock: round1(received - used - lost), losses };
  });
}

/** Validarea unei ieșiri declarate de gospodar (folosire sau pierdere); întoarce cantitatea curată. */
export function validateOutflow(input: { item: string; kind: string; quantity: number; lossKind?: string; note?: string }, stock: SupplyStock[]) {
  if (!(input.item in SUPPLY_ITEMS)) throw new Error("Alege articolul.");
  if (input.kind !== "folosire" && input.kind !== "pierdere") throw new Error("Alege folosire sau pierdere.");
  const item = input.item as SupplyItem;
  const q = SUPPLY_ITEMS[item].unit === "buc" ? input.quantity : round1(input.quantity);
  if (!(q > 0)) throw new Error("Cantitatea trebuie să fie pozitivă.");
  if (SUPPLY_ITEMS[item].unit === "buc" && !Number.isInteger(q)) throw new Error("Bucățile se scriu în numere întregi.");
  const have = stock.find((s) => s.item === item)?.stock ?? 0;
  if (q > have) throw new Error(`În stoc sunt doar ${have} ${SUPPLY_ITEMS[item].unit}; nu se poate scoate mai mult.`);
  if (input.kind === "pierdere" && !(input.lossKind && input.lossKind in SUPPLY_LOSS_KINDS)) throw new Error("Alege motivul pierderii.");
  if (input.kind === "pierdere" && input.lossKind === "altul" && (input.note ?? "").trim().length < 5) throw new Error("Scrie motivul pierderii.");
  return { item, kind: input.kind as "folosire" | "pierdere", quantity: q, ...(input.kind === "pierdere" ? { lossKind: input.lossKind as SupplyLossKind } : {}) };
}

/**
 * Pornirea țarcului: puii de o zi așezați ies din stocul gospodăriei, automat, doar dacă stocul îi acoperă integral
 * (puii aduși altfel decât prin comandă nu au intrat în stoc; atunci nu se scade nimic, iar gospodarul vede stocul).
 */
export function penStartUsage(stock: SupplyStock[], birds: number): number | null {
  const have = stock.find((s) => s.item === "pui")?.stock ?? 0;
  return birds > 0 && Number.isInteger(birds) && have >= birds ? birds : null;
}

/** Articolul de stoc corespunzător unei linii de comandă (furajele au stocul lor pe țarc). */
export const supplyItemOfLine = (kind: string): SupplyItem | null => (kind === "pui" || kind === "asternut" || kind === "materiale" ? kind : null);
