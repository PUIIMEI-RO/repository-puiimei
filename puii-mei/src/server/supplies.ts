import "server-only";
import { randomUUID } from "node:crypto";
import { store } from "@/server/db/store";
import { auditNote } from "@/server/audit";
import { supplyStock, validateOutflow, type SupplyItem, type SupplyMovement } from "@/lib/supplies";

/**
 * Stocul gospodăriei pentru pui de o zi, așternut și materiale. Intrările se scriu la recepția comenzii de
 * aprovizionare (în aceeași tranzacție, vezi `receivePo`); ieșirile le declară gospodarul.
 */
const MOVES = "supply-movements";

export const supplyMovesOf = async (farmSlug: string) => (await store.findBy<SupplyMovement>(MOVES, "farmSlug", farmSlug)).sort((a, b) => b.at.localeCompare(a.at));
export const allSupplyMoves = () => store.list<SupplyMovement>(MOVES);
export const farmSupplyStock = async (farmSlug: string) => supplyStock(await supplyMovesOf(farmSlug));

/** Intrarea din recepția unei comenzi (apelată în tranzacția recepției). */
export async function addSupplyIntake(m: { farmSlug: string; item: SupplyItem; quantity: number; lotCode?: string; poNumber: string; supplierLot?: string; by: string }) {
  const doc: SupplyMovement = JSON.parse(JSON.stringify({ id: randomUUID(), kind: "intrare", at: new Date().toISOString(), ...m }));
  await store.append(MOVES, doc);
}

/**
 * Ieșirea declarată de gospodar (folosire sau pierdere cu motiv). Verificarea stocului și scrierea sunt în aceeași
 * tranzacție, sub zăvorul gospodăriei, ca două declarații simultane să nu scoată mai mult decât există.
 */
export async function addSupplyOutflow(farmSlug: string, input: { item: string; kind: string; quantity: number; lossKind?: string; note?: string; lotCode?: string; pen?: number }, by: string) {
  const doc = await store.atomic(async () => {
    // Zăvor pe gospodărie (rândul se blochează până la commit): declarațiile simultane se fac pe rând.
    const lock = `stoc-materiale-${farmSlug}`;
    await store.transact<{ id: string; at?: string }, null>("settings", lock, () => ({ patch: { at: new Date().toISOString() }, result: null }), { id: lock });
    const clean = validateOutflow(input, await farmSupplyStock(farmSlug));
    const d: SupplyMovement = JSON.parse(JSON.stringify({
      id: randomUUID(), farmSlug, ...clean, at: new Date().toISOString(), by,
      ...(input.lotCode ? { lotCode: input.lotCode } : {}), ...(input.pen ? { pen: input.pen } : {}),
      ...(input.note?.trim() ? { note: input.note.trim().slice(0, 500) } : {}),
    }));
    await store.append(MOVES, d);
    return d;
  });
  auditNote({ householdId: farmSlug, resourceId: doc.id, changes: { articol: doc.item, tip: doc.kind, cantitate: String(doc.quantity), ...(doc.lossKind ? { motiv: doc.lossKind } : {}) } });
  return doc;
}
