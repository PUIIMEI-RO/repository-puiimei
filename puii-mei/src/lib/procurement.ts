/**
 * Pasul 5 (AD09 + ML08): aprovizionarea reală — furnizori, comenzi de aprovizionare, recepție pe comandă, stoc și
 * pierderi. Model pur.
 *
 * Regula strictă a fondatorului (13.12.2026): ECORATE nu este intermediar. Cumpărătorul fiecărei comenzi este
 * gospodăria (entitatea ei juridică), care plătește furnizorul direct, din contul propriu. ECORATE doar administrează
 * comanda pe bază de contract și mandat: o pregătește, o urmărește, verifică recepția. Nu cumpără, nu încasează, nu
 * plătește nimic din producție. De aceea comanda nu are niciun câmp pentru un cont ECORATE, iar o comandă nu pleacă la
 * furnizor fără aprobarea gospodăriei și fără datele entității ei.
 */

export const SUPPLIER_KINDS = { furaje: "Furaje", pui: "Pui de o zi", materiale: "Materiale (așternut, consumabile)", veterinar: "Produse veterinare" } as const;
export type SupplierKind = keyof typeof SUPPLIER_KINDS;

export interface Supplier {
  id: string;
  /** Identificatorul unic, `FUR-0001` (AD09.024). */
  code: string;
  name: string;
  /** CUI-ul real al furnizorului, dacă e cunoscut (nu se inventează). */
  cui?: string;
  kinds: SupplierKind[];
  county?: string;
  contact?: string;
  phone?: string;
  email?: string;
  active: boolean;
  note?: string;
  createdAt: string;
  createdBy: string;
}

export const supplierCode = (seq: number) => `FUR-${String(seq).padStart(4, "0")}`;

export function validateSupplier(s: { name: string; kinds: string[]; email?: string; phone?: string }) {
  if (s.name.trim().length < 3) throw new Error("Numele furnizorului: cel puțin 3 caractere.");
  if (!s.kinds.length || !s.kinds.every((k) => k in SUPPLIER_KINDS)) throw new Error("Alege ce livrează furnizorul.");
  if (s.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)) throw new Error("Adresa de e-mail nu e validă.");
  if (s.phone && !/^[+\d][\d\s.-]{5,}$/.test(s.phone)) throw new Error("Telefonul nu e valid.");
}

export const LINE_KINDS = { furaje: "Furaje", pui: "Pui de o zi", asternut: "Așternut", materiale: "Materiale" } as const;
export type LineKind = keyof typeof LINE_KINDS;
export const LINE_UNIT: Record<LineKind, "kg" | "buc"> = { furaje: "kg", pui: "buc", asternut: "kg", materiale: "buc" };

export interface PoLine {
  id: string;
  kind: LineKind;
  /** Faza din schema de furaje (doar pentru furaje): recepția intră direct în stocul țarcului. */
  phase?: string;
  description: string;
  /** Cantitatea comandată, în unitatea liniei (kg cu o zecimală sau bucăți). */
  quantity: number;
  /** Prețul unitar estimat, în bani (opțional; valoarea reală vine din factura furnizorului către gospodărie). */
  unitPriceBani?: number;
}

export interface PoReception {
  id: string;
  lineId: string;
  quantity: number;
  /** Lotul furnizorului (de pe sac / aviz), obligatoriu la furaje și pui: trasabilitate. */
  supplierLot?: string;
  pen?: number;
  /** Neconformitatea constatată la recepție (AD09.017), dacă există. */
  nonconformity?: string;
  at: string;
  by: string;
}

export type PoStatus = "ciorna" | "aprobata" | "confirmata" | "in-transport" | "receptionata" | "anulata";
export const PO_STATUS_LABEL: Record<PoStatus, string> = {
  ciorna: "ciornă (așteaptă gospodăria)",
  aprobata: "aprobată de gospodărie",
  confirmata: "confirmată de furnizor",
  "in-transport": "în transport",
  receptionata: "recepționată",
  anulata: "anulată",
};

export type PoMove = "aproba" | "confirma" | "expediaza" | "anuleaza";
export const PO_MOVE_LABEL: Record<PoMove, string> = { aproba: "Aprobă comanda", confirma: "Furnizorul a confirmat", expediaza: "Marfa e în drum", anuleaza: "Anulează" };

export interface PoEvent {
  at: string;
  by: string;
  from: PoStatus;
  to: PoStatus;
  note?: string;
}

export interface Buyer {
  legalName: string;
  cui: string;
  address: string;
}

export interface PurchaseOrder {
  id: string;
  /** `CA-2026-00001` (comandă de aprovizionare). */
  number: string;
  farmSlug: string;
  lotCode?: string;
  supplierId: string;
  supplierName: string;
  lines: PoLine[];
  expectedOn: string;
  status: PoStatus;
  /** Cumpărătorul: entitatea gospodăriei, fixată când comanda pleacă la furnizor. Niciodată ECORATE. */
  buyer?: Buyer;
  receptions: PoReception[];
  /** Plata făcută de gospodărie, direct furnizorului (se notează doar referința; banii nu trec prin ECORATE). */
  paidByFarm?: { date: string; reference: string; at: string; by: string };
  note?: string;
  createdAt: string;
  createdBy: string;
  history: PoEvent[];
}

export const PAYMENT_RULE = "Cumpărătorul este gospodăria. Plata se face direct din contul gospodăriei către furnizor; ECORATE nu încasează și nu plătește.";

export const poNumber = (year: number, seq: number) => `CA-${year}-${String(seq).padStart(5, "0")}`;

const round1 = (n: number) => Math.round(n * 10) / 10;

export function validateLines(lines: Omit<PoLine, "id">[], phases: string[]) {
  if (!lines.length) throw new Error("Comanda are nevoie de cel puțin o linie.");
  for (const l of lines) {
    if (!(l.kind in LINE_KINDS)) throw new Error("Tipul liniei nu e valid.");
    if (l.kind === "furaje" && (!l.phase || !phases.includes(l.phase))) throw new Error("La furaje alege faza din schemă.");
    if (!(l.quantity > 0)) throw new Error("Cantitatea trebuie să fie pozitivă.");
    if (LINE_UNIT[l.kind] === "buc" && !Number.isInteger(l.quantity)) throw new Error("Bucățile se comandă în numere întregi.");
    if (l.description.trim().length < 2) throw new Error("Descrie fiecare linie.");
    if (l.unitPriceBani != null && !(Number.isInteger(l.unitPriceBani) && l.unitPriceBani >= 0)) throw new Error("Prețul unitar nu e valid.");
  }
}

export const lineReceived = (po: PurchaseOrder, lineId: string) => round1(po.receptions.filter((r) => r.lineId === lineId).reduce((t, r) => t + r.quantity, 0));
export const lineRemaining = (po: PurchaseOrder, line: PoLine) => round1(Math.max(0, line.quantity - lineReceived(po, line.id)));
export const fullyReceived = (po: PurchaseOrder) => po.lines.every((l) => lineRemaining(po, l) === 0);
export const partiallyReceived = (po: PurchaseOrder) => po.receptions.length > 0 && !fullyReceived(po);
export const nonconformities = (po: PurchaseOrder) => po.receptions.filter((r) => r.nonconformity);

/** Valoarea estimată (din prețurile unitare), în bani; liniile fără preț nu se adună. */
export const estimatedBani = (po: PurchaseOrder) => po.lines.reduce((t, l) => t + (l.unitPriceBani != null ? Math.round(l.unitPriceBani * l.quantity) : 0), 0);

export const isOpenPo = (po: PurchaseOrder) => po.status !== "receptionata" && po.status !== "anulata";
/** Restantă (AD09.016): termenul a trecut și marfa n-a fost recepționată integral. */
export const isOverduePo = (po: PurchaseOrder, today: string) => isOpenPo(po) && po.expectedOn < today;

const NEXT: Record<PoMove, { from: PoStatus[]; to: PoStatus }> = {
  aproba: { from: ["ciorna"], to: "aprobata" },
  confirma: { from: ["aprobata"], to: "confirmata" },
  expediaza: { from: ["confirmata"], to: "in-transport" },
  anuleaza: { from: ["ciorna", "aprobata", "confirmata", "in-transport"], to: "anulata" },
};

/** Cine poate face fiecare pas: gospodăria aprobă (e cumpărătorul); compania administrează restul, pe mandat. */
export const MOVE_ACTOR: Record<PoMove, "gospodar" | "admin" | "oricare"> = { aproba: "gospodar", confirma: "admin", expediaza: "oricare", anuleaza: "oricare" };

export function allowedMoves(po: PurchaseOrder, actor: "gospodar" | "admin"): PoMove[] {
  return (Object.keys(NEXT) as PoMove[]).filter((m) => NEXT[m].from.includes(po.status) && (MOVE_ACTOR[m] === "oricare" || MOVE_ACTOR[m] === actor) && !(m === "anuleaza" && po.receptions.length > 0));
}

export function movePo(po: PurchaseOrder, move: PoMove, actor: { role: "gospodar" | "admin"; name: string }, note: string, now: Date, buyer?: Buyer | null): PurchaseOrder {
  if (!allowedMoves(po, actor.role).includes(move)) throw new Error(`„${PO_MOVE_LABEL[move]}” nu se poate aplica unei comenzi ${PO_STATUS_LABEL[po.status]}.`);
  const clean = note.trim().slice(0, 500);
  if (move === "anuleaza" && clean.length < 5) throw new Error("Scrie motivul anulării (cel puțin 5 caractere).");
  const extra: Partial<PurchaseOrder> = {};
  if (move === "confirma") {
    // Comanda pleacă la furnizor doar pe numele entității gospodăriei.
    if (!buyer) throw new Error("Lipsesc datele entității gospodăriei (Admin › Gospodărie › Date fiscale): cumpărătorul e gospodăria.");
    extra.buyer = buyer;
  }
  const to = NEXT[move].to;
  return { ...po, ...extra, status: to, history: [...po.history, { at: now.toISOString(), by: actor.name, from: po.status, to, ...(clean ? { note: clean } : {}) }] };
}

/** Recepția unei linii: nu se poate primi mai mult decât s-a comandat; furajele și puii cer lotul furnizorului. */
export function receive(po: PurchaseOrder, r: Omit<PoReception, "id" | "at">, id: string, now: Date): PurchaseOrder {
  if (po.status !== "confirmata" && po.status !== "in-transport") throw new Error("Recepția se face după confirmarea furnizorului.");
  const line = po.lines.find((l) => l.id === r.lineId);
  if (!line) throw new Error("Linia nu există în comandă.");
  const qty = round1(r.quantity);
  if (!(qty > 0)) throw new Error("Cantitatea recepționată trebuie să fie pozitivă.");
  if (LINE_UNIT[line.kind] === "buc" && !Number.isInteger(qty)) throw new Error("Bucățile se recepționează în numere întregi.");
  if (qty > lineRemaining(po, line)) throw new Error(`Se pot recepționa cel mult ${lineRemaining(po, line)} ${LINE_UNIT[line.kind]} pe această linie; surplusul se trece ca neconformitate, nu în stoc.`);
  if ((line.kind === "furaje" || line.kind === "pui") && !r.supplierLot?.trim()) throw new Error("Scrie lotul furnizorului (de pe sac / aviz).");
  if (line.kind === "furaje" && !(r.pen && r.pen >= 1)) throw new Error("Alege țarcul în care intră furajul.");
  const rec: PoReception = { ...r, quantity: qty, id, at: now.toISOString(), ...(r.supplierLot ? { supplierLot: r.supplierLot.trim() } : {}), ...(r.nonconformity?.trim() ? { nonconformity: r.nonconformity.trim().slice(0, 500) } : { nonconformity: undefined }) };
  const next: PurchaseOrder = { ...po, receptions: [...po.receptions, rec] };
  if (fullyReceived(next)) next.history = [...po.history, { at: rec.at, by: r.by, from: po.status, to: "receptionata", note: "Recepție integrală" }];
  return fullyReceived(next) ? { ...next, status: "receptionata" } : next;
}

export function markPaid(po: PurchaseOrder, p: { date: string; reference: string }, by: string, now: Date): PurchaseOrder {
  if (po.status === "ciorna" || po.status === "anulata") throw new Error("Doar o comandă trimisă furnizorului se poate marca plătită.");
  if (po.paidByFarm) throw new Error("Plata e deja notată.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) throw new Error("Data plății nu e validă.");
  if (p.reference.trim().length < 3) throw new Error("Scrie referința plății (ordinul de plată / chitanța gospodăriei).");
  return { ...po, paidByFarm: { date: p.date, reference: p.reference.trim().slice(0, 120), at: now.toISOString(), by } };
}

export interface PoSummary {
  planificate: number;
  confirmate: number;
  inTransport: number;
  receptionate: number;
  restante: number;
  neconforme: number;
  estimatBani: number;
}

/** Cifrele situației centralizate (AD09.012–AD09.018). */
export function summarizePos(pos: PurchaseOrder[], today: string): PoSummary {
  const live = pos.filter((p) => p.status !== "anulata");
  return {
    planificate: live.filter((p) => p.status === "ciorna" || p.status === "aprobata").length,
    confirmate: live.filter((p) => p.status === "confirmata").length,
    inTransport: live.filter((p) => p.status === "in-transport").length,
    receptionate: live.filter((p) => p.status === "receptionata").length,
    restante: live.filter((p) => isOverduePo(p, today)).length,
    neconforme: live.filter((p) => nonconformities(p).length > 0).length,
    estimatBani: live.reduce((t, p) => t + estimatedBani(p), 0),
  };
}

/** Motivele pierderilor de furaj (ML08.14): deteriorat, expirat, vărsat, altul — „furajele aruncate”. */
export const LOSS_KINDS = { deteriorat: "Deteriorat / mucegăit (aruncat)", expirat: "Expirat", varsat: "Vărsat / risipit", rozatoare: "Rozătoare / dăunători", altul: "Alt motiv" } as const;
export type LossKind = keyof typeof LOSS_KINDS;

export const fmtLei = (bani: number) => `${(bani / 100).toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
