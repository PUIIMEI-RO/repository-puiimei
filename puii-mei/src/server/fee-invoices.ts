import "server-only";
import { store } from "@/server/db/store";
import { auditNote } from "@/server/audit";
import { todayRo } from "@/lib/today-ro";
import type { SettlementRecord } from "@/lib/domain";
import {
  dueDate,
  emissionBlockers,
  feeLinesFor,
  invoiceNumber,
  totals,
  validCui,
  type FeeInvoice,
  type IssuerFiscal,
  type RecipientFiscal,
} from "@/lib/fee-invoice";

/**
 * Facturile de onorariu ECORATE → gospodărie (SC-041; calculul în src/lib/fee-invoice.ts). Ciornă pe lot din decont,
 * emitere cu număr fără goluri (contor atomic pe an), plată din contul gospodăriei. Fără e-Factura (contabilitatea).
 */
const INVOICES = "fee-invoices";
const FISCAL = "farm-fiscal";
const SETTINGS = "settings";
// Id-ul documentului (în „settings”), nu o colecție.
const issuerId = "facturare-ecorate";
const SETTLEMENTS = "settlements";

type Actor = { name: string };

export async function issuerFiscal(): Promise<IssuerFiscal | null> {
  const d = await store.get<IssuerFiscal & { id: string }>(SETTINGS, issuerId);
  if (!d) return null;
  return { legalName: d.legalName, cui: d.cui, regCom: d.regCom, address: d.address, iban: d.iban, bank: d.bank, vatRatePct: d.vatRatePct ?? null, series: d.series, paymentTermDays: d.paymentTermDays ?? null, updatedAt: d.updatedAt, updatedBy: d.updatedBy };
}

/** MASTER: datele fiscale ECORATE (structură, nu operare). Valorile se verifică la emitere, nu aici. */
export async function saveIssuerFiscal(data: Omit<IssuerFiscal, "updatedAt" | "updatedBy">, by: Actor) {
  if (data.cui.trim() && !validCui(data.cui)) throw new Error("CUI-ul ECORATE nu e valid (cifra de control).");
  if (data.series && !/^[A-Z]{1,8}$/.test(data.series)) throw new Error("Seria: 1–8 litere mari.");
  if (data.vatRatePct !== null && !(data.vatRatePct >= 0 && data.vatRatePct <= 30)) throw new Error("Cota TVA: între 0 și 30.");
  if (data.paymentTermDays !== null && !(Number.isInteger(data.paymentTermDays) && data.paymentTermDays >= 0 && data.paymentTermDays <= 120)) throw new Error("Termenul de plată: 0–120 de zile.");
  const doc = { ...data, updatedAt: new Date().toISOString(), updatedBy: by.name };
  await store.transact<IssuerFiscal & { id: string }, void>(SETTINGS, issuerId, () => ({ patch: doc, result: undefined }), { id: issuerId, ...doc });
  auditNote({ resourceId: issuerId, changes: { cui: data.cui, serie: data.series, tva: data.vatRatePct, termen: data.paymentTermDays } });
}

export async function farmFiscal(farmSlug: string): Promise<RecipientFiscal | null> {
  const d = await store.get<RecipientFiscal & { id: string }>(FISCAL, farmSlug);
  return d ? { legalName: d.legalName, cui: d.cui, address: d.address } : null;
}

/** Admin (financiar): datele fiscale ale entității gospodăriei (Producătorul Local), destinatarul facturii. */
export async function saveFarmFiscal(farmSlug: string, data: RecipientFiscal, by: Actor) {
  if (data.legalName.trim().length < 3) throw new Error("Denumirea entității: cel puțin 3 caractere.");
  if (!validCui(data.cui)) throw new Error("CUI-ul gospodăriei nu e valid (cifra de control).");
  if (data.address.trim().length < 5) throw new Error("Adresa: cel puțin 5 caractere.");
  const doc = { legalName: data.legalName.trim(), cui: data.cui.trim().toUpperCase(), address: data.address.trim(), updatedAt: new Date().toISOString(), updatedBy: by.name };
  await store.transact<RecipientFiscal & { id: string }, void>(FISCAL, farmSlug, () => ({ patch: doc, result: undefined }), { id: farmSlug, ...doc });
  auditNote({ householdId: farmSlug, resourceId: farmSlug, changes: { entitate: doc.legalName, cui: doc.cui } });
}

export async function invoicesOfFarm(farmSlug: string) {
  return (await store.findBy<FeeInvoice>(INVOICES, "farmSlug", farmSlug)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function allInvoices() {
  return (await store.list<FeeInvoice>(INVOICES)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export const invoiceById = (id: string) => store.get<FeeInvoice>(INVOICES, id);

const invoicedIds = (invoices: FeeInvoice[]) => new Set(invoices.filter((i) => i.status !== "anulata").flatMap((i) => i.lines.map((l) => l.settlementId)));

/** Loturile cu onorariu decontat și încă nefacturat (pentru lista din Admin). */
export async function unbilledLots() {
  const [settlements, invoices] = await Promise.all([store.list<SettlementRecord>(SETTLEMENTS), store.list<FeeInvoice>(INVOICES)]);
  const done = invoicedIds(invoices);
  const lots = new Map<string, { lotCode: string; farmSlug: string; bani: number; lines: number }>();
  for (const s of settlements) {
    const [line] = feeLinesFor([s], s.lotCode, done);
    if (!line) continue;
    const cur = lots.get(s.lotCode) ?? { lotCode: s.lotCode, farmSlug: s.farmSlug, bani: 0, lines: 0 };
    cur.bani += line.bani;
    cur.lines++;
    lots.set(s.lotCode, cur);
  }
  return [...lots.values()].sort((a, b) => a.lotCode.localeCompare(b.lotCode));
}

/** Ciorna facturii de onorariu pentru un lot: liniile decontate și nefacturate. Atomic (fără dublă facturare). */
export async function createDraft(lotCode: string, by: Actor): Promise<FeeInvoice> {
  return store.atomic(async () => {
    const settlements = await store.findBy<SettlementRecord>(SETTLEMENTS, "lotCode", lotCode);
    if (!settlements.length) throw new Error("Lotul nu are livrări decontate.");
    const farmSlug = settlements[0].farmSlug;
    const lines = feeLinesFor(settlements, lotCode, invoicedIds(await invoicesOfFarm(farmSlug)));
    if (!lines.length) throw new Error("Tot onorariul lotului e deja facturat.");
    const inv: FeeInvoice = { id: crypto.randomUUID(), farmSlug, lotCode, status: "ciorna", lines, netBani: totals(lines, 0).netBani, createdAt: new Date().toISOString(), createdBy: by.name };
    await store.append(INVOICES, inv);
    auditNote({ householdId: farmSlug, resourceId: inv.id, changes: { lot: lotCode, linii: lines.length, netBani: inv.netBani } });
    return inv;
  });
}

/** Emiterea: număr din seria ECORATE (contor atomic pe an, fără goluri), instantanee fiscale, TVA, scadență. */
export async function issueInvoice(id: string, by: Actor): Promise<FeeInvoice> {
  return store.atomic(async () => {
    const inv = await invoiceById(id);
    if (!inv) throw new Error("Factura nu există.");
    const [issuer, recipient] = await Promise.all([issuerFiscal(), farmFiscal(inv.farmSlug)]);
    const blockers = emissionBlockers(inv, issuer, recipient);
    if (blockers.length) throw new Error(blockers.join(" "));
    const issueDate = todayRo();
    const year = Number(issueDate.slice(0, 4));
    const seq = await store.transact<{ id: string; last: number }, number>(SETTINGS, `facturare-contor-${issuer!.series}-${year}`, (cur) => {
      const next = (cur?.last ?? 0) + 1;
      return { patch: { last: next }, result: next };
    }, { id: `facturare-contor-${issuer!.series}-${year}`, last: 0 });
    const t = totals(inv.lines, issuer!.vatRatePct!);
    const patch: Partial<FeeInvoice> = {
      status: "emisa",
      number: invoiceNumber(issuer!.series, year, seq),
      issueDate,
      dueDate: dueDate(issueDate, issuer!.paymentTermDays!),
      vatRatePct: issuer!.vatRatePct!,
      ...t,
      issuer: issuer!,
      recipient: recipient!,
      issuedAt: new Date().toISOString(),
      issuedBy: by.name,
    };
    const done = await store.update<FeeInvoice>(INVOICES, id, patch);
    auditNote({ householdId: inv.farmSlug, resourceId: id, changes: { numar: patch.number, totalBani: t.totalBani } });
    return done!;
  });
}

/** Plata onorariului, din contul gospodăriei în contul ECORATE (singurul flux de bani spre ECORATE, SC-041). */
export async function markPaid(id: string, data: { date: string; reference: string }, by: Actor) {
  const inv = await invoiceById(id);
  if (!inv) throw new Error("Factura nu există.");
  if (inv.status !== "emisa") throw new Error("Doar o factură emisă se poate marca plătită.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || data.date < inv.issueDate!) throw new Error("Data plății: cel mai devreme data emiterii.");
  if (data.reference.trim().length < 3) throw new Error("Scrie referința plății (ordinul de plată / extrasul).");
  await store.update<FeeInvoice>(INVOICES, id, { status: "platita", paid: { date: data.date, reference: data.reference.trim(), at: new Date().toISOString(), by: by.name } });
  auditNote({ householdId: inv.farmSlug, resourceId: id, changes: { platita: data.date } });
}

/** Doar ciorna se anulează aici; o factură emisă se corectează prin storno, în contabilitate. */
export async function cancelDraft(id: string, reason: string, by: Actor) {
  const inv = await invoiceById(id);
  if (!inv) throw new Error("Factura nu există.");
  if (inv.status !== "ciorna") throw new Error("O factură emisă nu se anulează din platformă: se face storno în contabilitate.");
  if (reason.trim().length < 3) throw new Error("Scrie motivul anulării.");
  await store.update<FeeInvoice>(INVOICES, id, { status: "anulata", cancelled: { reason: reason.trim(), at: new Date().toISOString(), by: by.name } });
  auditNote({ householdId: inv.farmSlug, resourceId: id, changes: { anulata: reason.trim() } });
}
