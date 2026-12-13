import "server-only";
import { addSupplyIntake } from "@/server/supplies";
import { supplyItemOfLine } from "@/lib/supplies";
import { randomUUID } from "node:crypto";
import { store } from "@/server/db/store";
import { auditNote } from "@/server/audit";
import { deliverInApp } from "@/server/inbox";
import { userRepository } from "@/server/repositories/users";
import { lotRepository } from "@/server/repositories/catalog";
import { farmFiscal } from "@/server/fee-invoices";
import { addReception, currentSchema, lotFeedView } from "@/server/feed-supply";
import { lotStatus } from "@/lib/lots";
import { todayRo } from "@/lib/today-ro";
import {
  LINE_UNIT,
  SUPPLIER_KINDS,
  markPaid,
  movePo,
  poNumber,
  receive,
  supplierCode,
  validateLines,
  validateSupplier,
  type LossKind,
  type PoLine,
  type PoMove,
  type PurchaseOrder,
  type Supplier,
  type SupplierKind,
} from "@/lib/procurement";

/**
 * Pasul 5 (AD09 + ML08): furnizorii, comenzile de aprovizionare ale gospodăriilor, recepția pe comandă și stocul.
 * Regulile sunt în src/lib/procurement.ts. Cumpărătorul e mereu gospodăria; ECORATE administrează pe mandat.
 */
const SUPPLIERS = "suppliers";
const POS = "purchase-orders";

type Actor = { name: string; role: string };

export const supplierById = (id: string) => store.get<Supplier>(SUPPLIERS, id);
export const allSuppliers = async () => (await store.list<Supplier>(SUPPLIERS)).sort((a, b) => a.code.localeCompare(b.code));
export const poById = (id: string) => store.get<PurchaseOrder>(POS, id);
export const posOfFarm = async (farmSlug: string) => (await store.findBy<PurchaseOrder>(POS, "farmSlug", farmSlug)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const allPos = async () => (await store.list<PurchaseOrder>(POS)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

async function nextSeq(key: string) {
  return store.transact<{ id: string; last: number }, number>("settings", key, (cur) => {
    const next = (cur?.last ?? 0) + 1;
    return { patch: { last: next }, result: next };
  }, { id: key, last: 0 });
}

const clean = <T>(o: T): T => JSON.parse(JSON.stringify(o));

export async function saveSupplier(input: { id?: string; name: string; cui?: string; kinds: string[]; county?: string; contact?: string; phone?: string; email?: string; active?: boolean; note?: string }, by: Actor): Promise<Supplier> {
  validateSupplier(input);
  const fields = {
    name: input.name.trim().slice(0, 140),
    cui: input.cui?.trim() || undefined,
    kinds: input.kinds.filter((k): k is SupplierKind => k in SUPPLIER_KINDS),
    county: input.county?.trim() || undefined,
    contact: input.contact?.trim() || undefined,
    phone: input.phone?.trim() || undefined,
    email: input.email?.trim() || undefined,
    note: input.note?.trim().slice(0, 1000) || undefined,
  };
  if (input.id) {
    const cur = await supplierById(input.id);
    if (!cur) throw new Error("Furnizorul nu există.");
    const next = clean({ ...cur, ...fields, active: input.active ?? cur.active });
    await store.update<Supplier>(SUPPLIERS, cur.id, { ...next, cui: next.cui ?? null, county: next.county ?? null, contact: next.contact ?? null, phone: next.phone ?? null, email: next.email ?? null, note: next.note ?? null } as unknown as Partial<Supplier>);
    auditNote({ resourceId: cur.id, changes: { furnizor: next.name, activ: String(next.active) } });
    return next;
  }
  return store.atomic(async () => {
    const seq = await nextSeq("furnizori-contor");
    const s: Supplier = clean({ id: randomUUID(), code: supplierCode(seq), ...fields, active: true, createdAt: new Date().toISOString(), createdBy: by.name });
    await store.append(SUPPLIERS, s);
    auditNote({ resourceId: s.id, changes: { furnizor: s.name, cod: s.code } });
    return s;
  });
}

const gospodari = async (farmSlug: string) => (await userRepository.byFarm(farmSlug)).filter((u) => u.role === "gospodar" && u.status === "activ").map((u) => u.id);

/** Compania pregătește comanda pe mandat (ciornă); gospodăria, cumpărătorul, o aprobă. */
export async function createPo(input: { farmSlug: string; lotCode?: string; supplierId: string; expectedOn: string; note?: string; lines: Omit<PoLine, "id">[] }, by: Actor): Promise<PurchaseOrder> {
  const supplier = await supplierById(input.supplierId);
  if (!supplier || !supplier.active) throw new Error("Alege un furnizor activ.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.expectedOn)) throw new Error("Alege data estimată a livrării.");
  const schema = await currentSchema();
  validateLines(input.lines, schema.phases.map((p) => p.key));
  if (input.lotCode) {
    const lot = await lotRepository.byCode(input.lotCode, { all: true });
    if (!lot || lot.farmSlug !== input.farmSlug) throw new Error("Lotul nu aparține gospodăriei.");
  } else if (input.lines.some((l) => l.kind === "furaje")) throw new Error("Furajele se comandă pe lot (intră în stocul țarcurilor lotului).");
  const year = Number(todayRo().slice(0, 4));
  const po = await store.atomic(async () => {
    const seq = await nextSeq(`aprovizionare-contor-${year}`);
    const now = new Date().toISOString();
    const doc: PurchaseOrder = clean({
      id: randomUUID(),
      number: poNumber(year, seq),
      farmSlug: input.farmSlug,
      lotCode: input.lotCode || undefined,
      supplierId: supplier.id,
      supplierName: supplier.name,
      lines: input.lines.map((l) => ({ ...l, id: randomUUID(), description: l.description.trim().slice(0, 200) })),
      expectedOn: input.expectedOn,
      status: "ciorna",
      receptions: [],
      note: input.note?.trim().slice(0, 1000) || undefined,
      createdAt: now,
      createdBy: by.name,
      history: [],
    });
    await store.append(POS, doc);
    auditNote({ householdId: doc.farmSlug, resourceId: doc.id, changes: { comanda: doc.number, furnizor: supplier.name, linii: String(doc.lines.length) } });
    return doc;
  });
  const to = await gospodari(po.farmSlug);
  if (to.length) await deliverInApp(to, { title: `Comandă de aprovizionare de aprobat: ${po.number}`, body: `${po.supplierName}, livrare estimată ${po.expectedOn}. Plata o face gospodăria, direct furnizorului.`, href: "/cont/gospodar/furaje#comenzi", priority: "ridicata" });
  return po;
}

export async function movePoById(id: string, move: PoMove, note: string, actor: { role: "gospodar" | "admin"; name: string; farmSlug?: string }) {
  const cur = await poById(id);
  if (!cur) throw new Error("Comanda nu există.");
  if (actor.role === "gospodar" && cur.farmSlug !== actor.farmSlug) throw new Error("Neautorizat");
  const buyer = move === "confirma" ? await farmFiscal(cur.farmSlug) : undefined;
  const next = movePo(cur, move, actor, note, new Date(), buyer);
  await store.transact<PurchaseOrder, void>(POS, id, (doc) => {
    if (!doc || doc.status !== cur.status) throw new Error("Comanda s-a schimbat între timp; reîncarcă pagina.");
    return { patch: clean({ status: next.status, history: next.history, ...(next.buyer ? { buyer: next.buyer } : {}) }), result: undefined };
  });
  auditNote({ householdId: cur.farmSlug, resourceId: id, changes: { comanda: cur.number, din: cur.status, in: next.status } });
  return next;
}

/** Recepția pe comandă: furajele intră direct în stocul țarcului (cu lotul furnizorului), în aceeași tranzacție. */
export async function receivePo(id: string, input: { lineId: string; quantity: number; supplierLot?: string; pen?: number; nonconformity?: string }, actor: { role: "gospodar" | "admin"; name: string; farmSlug?: string }) {
  const cur = await poById(id);
  if (!cur) throw new Error("Comanda nu există.");
  if (actor.role === "gospodar" && cur.farmSlug !== actor.farmSlug) throw new Error("Neautorizat");
  const by = `${actor.name} (${actor.role})`;
  const next = receive(cur, { ...input, by }, randomUUID(), new Date());
  const rec = next.receptions.at(-1)!;
  const line = cur.lines.find((l) => l.id === input.lineId)!;
  await store.atomic(async () => {
    await store.transact<PurchaseOrder, void>(POS, id, (doc) => {
      if (!doc || doc.receptions.length !== cur.receptions.length) throw new Error("Comanda s-a schimbat între timp; reîncarcă pagina.");
      return { patch: clean({ receptions: next.receptions, status: next.status, history: next.history }), result: undefined };
    });
    const item = supplyItemOfLine(line.kind);
    if (item) await addSupplyIntake({ farmSlug: cur.farmSlug, item, quantity: rec.quantity, lotCode: cur.lotCode, poNumber: cur.number, supplierLot: rec.supplierLot, by });
    if (line.kind === "furaje" && cur.lotCode) {
      const lot = await lotRepository.byCode(cur.lotCode, { all: true });
      if (!lot) throw new Error("Lotul comenzii nu mai există.");
      await addReception(lot, { pen: rec.pen!, phase: line.phase!, grams: Math.round(rec.quantity * 1000), feedLot: rec.supplierLot!, supplier: cur.supplierName, by, poNumber: cur.number });
    }
  });
  auditNote({ householdId: cur.farmSlug, resourceId: id, changes: { comanda: cur.number, linie: line.description, cantitate: `${rec.quantity} ${LINE_UNIT[line.kind]}`, ...(rec.nonconformity ? { neconformitate: rec.nonconformity } : {}) } });
  return next;
}

/** Plata gospodăriei către furnizor: se notează doar referința; banii nu trec prin ECORATE. */
export async function markPoPaid(id: string, p: { date: string; reference: string }, actor: { role: "gospodar" | "admin"; name: string; farmSlug?: string }) {
  const cur = await poById(id);
  if (!cur) throw new Error("Comanda nu există.");
  if (actor.role === "gospodar" && cur.farmSlug !== actor.farmSlug) throw new Error("Neautorizat");
  const next = markPaid(cur, p, `${actor.name} (${actor.role})`, new Date());
  await store.update<PurchaseOrder>(POS, id, { paidByFarm: next.paidByFarm });
  auditNote({ householdId: cur.farmSlug, resourceId: id, changes: { comanda: cur.number, plata: p.reference } });
}

export interface LotStock {
  lotCode: string;
  farmSlug: string;
  requiredGrams: number;
  receivedGrams: number;
  consumedGrams: number;
  lostGrams: number;
  stockGrams: number;
  losses: Partial<Record<LossKind | "nespecificat", number>>;
}

/** Stocul live de furaje (ML08.01–ML08.03, ML08.14): pe lot, cu pierderile pe motiv („furaje aruncate”). */
export async function feedStock(farmSlug?: string): Promise<LotStock[]> {
  const lots = (farmSlug ? await lotRepository.byFarm(farmSlug, { all: true }) : await lotRepository.list({ all: true })).filter((l) => ["precomenzi-deschise", "in-crestere"].includes(lotStatus(l)) || (l.closed && lotStatus(l) !== "livrat"));
  return Promise.all(
    lots.map(async (lot) => {
      const v = await lotFeedView(lot);
      const losses: LotStock["losses"] = {};
      for (const m of v.movements.filter((x) => x.kind === "pierdere")) {
        const k = m.lossKind ?? "nespecificat";
        losses[k] = (losses[k] ?? 0) + m.grams;
      }
      const sum = (f: (p: (typeof v.pens)[number]) => number) => v.pens.reduce((t, p) => t + f(p), 0);
      return {
        lotCode: lot.code,
        farmSlug: lot.farmSlug,
        requiredGrams: v.lotRequirementGrams,
        receivedGrams: sum((p) => Object.values(p.received).reduce((a, b) => a + b, 0)),
        consumedGrams: sum((p) => p.consumed),
        lostGrams: sum((p) => p.lost),
        stockGrams: sum((p) => p.stock),
        losses,
      };
    }),
  );
}
