/**
 * Factura de onorariu ECORATE → gospodărie (regula strictă SC-041, fondator 13.12.2026): ECORATE nu este intermediar;
 * este plătită DOAR de gospodărie și îi facturează producătorului local (entitatea juridică a gospodăriei) servicii de
 * consultanță și administrare, pe bază de contract și mandat. Nimic din producție nu trece prin contul ECORATE.
 *
 * Onorariul = partea „companie” din decontul în lei/kg (economy-v2, tarif × kg livrate), pe lot. Factura NU conține
 * prețul produsului, avansul sau alte sume ale clientului: doar serviciul ECORATE către gospodărie.
 *
 * Ciclu: ciornă (din decont) → emisă (număr din seria ECORATE, fără goluri) → plătită (din contul gospodăriei).
 * Emiterea e blocată până există datele fiscale reale (ECORATE și gospodăria), regimul TVA și termenul de plată:
 * nu se inventează nimic. Transmiterea în e-Factura (ANAF) NU e implementată: o face contabilitatea.
 *
 * Funcții pure (sume în bani, întregi), testate în fee-invoice.test.ts.
 */

export type FeeInvoiceStatus = "ciorna" | "emisa" | "platita" | "anulata";

export interface IssuerFiscal {
  legalName: string;
  cui: string;
  regCom: string;
  address: string;
  iban: string;
  bank: string;
  /** Plătitor de TVA: cota (ex. 19 sau 21); neplătitor: 0. `null` = neconfigurat ⇒ emiterea e blocată. */
  vatRatePct: number | null;
  /** Seria facturilor (litere mari), ex. „ECR”. */
  series: string;
  /** Termenul de plată în zile de la emitere. */
  paymentTermDays: number | null;
  updatedAt?: string;
  updatedBy?: string;
}

export interface RecipientFiscal {
  legalName: string;
  cui: string;
  address: string;
}

export interface SettlementLike {
  id: string;
  lotCode: string;
  farmSlug: string;
  preorderNumber: string;
  deliveredGrams: number;
  tariffVersion: string;
  parts: { role: string; baniPerKg: number; bani: number }[];
}

export interface FeeInvoiceLine {
  settlementId: string;
  preorderNumber: string;
  deliveredGrams: number;
  baniPerKg: number;
  bani: number;
  tariffVersion: string;
}

export interface FeeInvoice {
  id: string;
  farmSlug: string;
  lotCode: string;
  status: FeeInvoiceStatus;
  lines: FeeInvoiceLine[];
  netBani: number;
  createdAt: string;
  createdBy: string;
  /** La emitere: numărul, data, scadența, cota TVA și instantaneele părților (nu se mai schimbă după emitere). */
  number?: string;
  issueDate?: string;
  dueDate?: string;
  vatRatePct?: number;
  vatBani?: number;
  totalBani?: number;
  issuer?: IssuerFiscal;
  recipient?: RecipientFiscal;
  issuedAt?: string;
  issuedBy?: string;
  paid?: { date: string; reference: string; at: string; by: string };
  cancelled?: { reason: string; at: string; by: string };
}

/** Descrierea serviciului pe factură (SC-041). */
export const SERVICE_DESCRIPTION = "Servicii de consultanță și administrare, conform contractului și mandatului";

/** Liniile de onorariu ale unui lot: partea „companie” a fiecărui colet decontat, fără cele deja facturate. */
export function feeLinesFor(settlements: SettlementLike[], lotCode: string, alreadyInvoiced: ReadonlySet<string>): FeeInvoiceLine[] {
  return settlements
    .filter((s) => s.lotCode === lotCode && !alreadyInvoiced.has(s.id))
    .flatMap((s) => {
      const part = s.parts.find((p) => p.role === "companie");
      return part && part.bani > 0 ? [{ settlementId: s.id, preorderNumber: s.preorderNumber, deliveredGrams: s.deliveredGrams, baniPerKg: part.baniPerKg, bani: part.bani, tariffVersion: s.tariffVersion }] : [];
    });
}

export function totals(lines: FeeInvoiceLine[], vatRatePct: number) {
  const netBani = lines.reduce((s, l) => s + l.bani, 0);
  const vatBani = Math.round((netBani * vatRatePct) / 100);
  return { netBani, vatBani, totalBani: netBani + vatBani };
}

/**
 * Codul de identificare fiscală românesc (CUI / CIF): 2–10 cifre, cu cifra de control (cheia 753217532), opțional
 * prefixat cu „RO” (plătitor de TVA).
 */
export function validCui(raw: string): boolean {
  const s = raw.trim().toUpperCase().replace(/^RO/, "").replace(/\s+/g, "");
  if (!/^\d{2,10}$/.test(s)) return false;
  const digits = s.split("").map(Number);
  const control = digits.pop()!;
  const key = [7, 5, 3, 2, 1, 7, 5, 3, 2].slice(9 - digits.length);
  const sum = digits.reduce((acc, d, i) => acc + d * key[i], 0);
  const c = ((sum * 10) % 11) % 10;
  return c === control;
}

/** Motivele pentru care o ciornă nu poate fi emisă (listă goală = se poate emite). */
export function emissionBlockers(inv: Pick<FeeInvoice, "status" | "lines">, issuer: IssuerFiscal | null, recipient: RecipientFiscal | null): string[] {
  const out: string[] = [];
  if (inv.status !== "ciorna") out.push("Doar o ciornă se poate emite.");
  if (!inv.lines.length) out.push("Factura nu are linii de onorariu.");
  if (!issuer) out.push("Datele fiscale ECORATE nu sunt configurate (MASTER › Facturare).");
  else {
    if (!issuer.legalName.trim() || /în curs de înființare/i.test(issuer.legalName)) out.push("Denumirea ECORATE: lipsește sau firma e „în curs de înființare”.");
    if (!validCui(issuer.cui)) out.push("CUI-ul ECORATE lipsește sau nu e valid.");
    if (!issuer.regCom.trim()) out.push("Numărul de la Registrul Comerțului (ECORATE) lipsește.");
    if (!issuer.address.trim()) out.push("Adresa sediului ECORATE lipsește.");
    if (!issuer.iban.trim()) out.push("Contul bancar ECORATE (pentru plata onorariului) lipsește.");
    if (issuer.vatRatePct === null) out.push("Regimul TVA al ECORATE nu e configurat.");
    if (!/^[A-Z]{1,8}$/.test(issuer.series)) out.push("Seria facturilor lipsește (1–8 litere mari).");
    if (!(issuer.paymentTermDays !== null && issuer.paymentTermDays >= 0)) out.push("Termenul de plată nu e configurat.");
  }
  if (!recipient) out.push("Datele fiscale ale gospodăriei (Producătorul Local) nu sunt completate.");
  else {
    if (!recipient.legalName.trim()) out.push("Denumirea entității gospodăriei lipsește.");
    if (!validCui(recipient.cui)) out.push("CUI-ul gospodăriei lipsește sau nu e valid.");
    if (!recipient.address.trim()) out.push("Adresa gospodăriei lipsește.");
  }
  return out;
}

export const invoiceNumber = (series: string, year: number, seq: number) => `${series}-${year}-${String(seq).padStart(5, "0")}`;

/** Data scadenței (YYYY-MM-DD) la `days` zile de la `issueDate` (YYYY-MM-DD), în calendar. */
export function dueDate(issueDate: string, days: number): string {
  const d = new Date(`${issueDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const baniLei = (bani: number) => `${(bani / 100).toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;

export const STATUS_LABEL: Record<FeeInvoiceStatus, string> = { ciorna: "ciornă", emisa: "emisă", platita: "plătită", anulata: "anulată" };
