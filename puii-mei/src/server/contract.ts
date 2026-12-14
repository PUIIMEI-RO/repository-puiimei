import "server-only";
import { masterFormulas } from "./formulas";
import { createHash } from "node:crypto";
import type { Preorder } from "@/lib/domain";
import { canonicalJson, contractInputs, nextVersion, type ContractReason } from "@/lib/contract-snapshot";
import { store } from "./db/store";
import { orderFarm } from "./orders";
import { zoneRepository } from "./repositories/catalog";
import { preorderRepository } from "./repositories/preorders";

/**
 * C02: îngheață contractul comenzii (o versiune nouă doar dacă s-a schimbat convenția). Se cheamă la alocare și la
 * realocare. Versiunile vechi nu se modifică. Întoarce versiunea nouă (sau null dacă nu s-a schimbat nimic).
 */
export async function freezeContract(orderId: string, meta: { by: string; reason: ContractReason; note?: string }) {
  return store.atomic(async () => {
    const order = await preorderRepository.byId(orderId);
    if (!order) throw new Error("Comandă inexistentă");
    const [{ lot, farm, payment }, zone] = await Promise.all([orderFarm(order), zoneRepository.byId(order.zoneId, { includeInactive: true })]);
    if (!lot || !farm) return null; // fără gospodărie nu există încă o convenție de înghețat
    const inputs = contractInputs(order, lot, farm, payment, zone, (await masterFormulas()).feedKgPerBird);
    const hash = createHash("sha256").update(canonicalJson(inputs)).digest("hex");
    const r = nextVersion(order.contractVersions, inputs, hash, { at: new Date().toISOString(), ...meta });
    if (!r.ok) throw new Error(r.error);
    if (!r.version) return null;
    await preorderRepository.update(order.id, { contractVersions: [...(order.contractVersions ?? []), r.version] });
    return { version: r.version, substitution: r.substitution, changes: r.changes };
  });
}

/** Ultima versiune a contractului, dacă există. */
export const currentContract = (p: Preorder) => p.contractVersions?.at(-1) ?? null;
