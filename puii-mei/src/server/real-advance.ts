import "server-only";
import type { Preorder } from "@/lib/domain";
import { realAdvance, type RealAdvance } from "@/lib/delivery-settlement";
import { toBani } from "@/lib/economy-v2";
import { expenseRepository } from "./repositories/documents";
import { lotRepository } from "./repositories/catalog";
import { preorderRepository } from "./repositories/preorders";

/**
 * Avansul real al comenzii, din cheltuielile CONFIRMATE ale lotului (pui, furaj, transport), împărțite pe puii comandați
 * activi ai lotului. Fără costuri confirmate → „indisponibil” (nimic estimat în locul lor).
 */
export async function orderRealAdvance(order: Preorder, paidLei: number): Promise<RealAdvance> {
  if (!order.lotCode) return { state: "indisponibil", reason: "Comanda nu e încă alocată pe lot." };
  const lot = await lotRepository.byCode(order.lotCode, { all: true });
  if (!lot) return { state: "indisponibil", reason: "Lotul nu există." };
  const [expenses, orders] = await Promise.all([expenseRepository.byFarm(lot.farmSlug), preorderRepository.byLots([lot.code])]);
  const costs = { pui: 0, furaj: 0, transport: 0 };
  for (const e of expenses) {
    if (e.lotCode !== lot.code || e.kind === "venit" || !e.confirmedAt) continue;
    if (e.category === "pui" || e.category === "furaj" || e.category === "transport") costs[e.category] += toBani(e.amount);
  }
  const lotOrderedBirds = orders.filter((p) => p.status !== "anulata").reduce((s, p) => s + p.birds, 0);
  return realAdvance({ lotCostsBani: costs, lotOrderedBirds, orderBirds: order.birds, paidBani: toBani(paidLei) });
}
