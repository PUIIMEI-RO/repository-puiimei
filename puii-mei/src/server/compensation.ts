import "server-only";
import type { Preorder } from "@/lib/domain";
import { compensate } from "@/lib/mortality-reserve";
import { seasonOf } from "@/lib/economy-v2";
import { sellableBirds } from "@/lib/growth";
import { lotsForPreorder } from "@/lib/sandbox";
import { lotRepository } from "./repositories/catalog";
import { geoEligibleLots } from "./geo-eligibility";

/**
 * GC-11 pe server, doar ca PROPUNERE (nu alocă nimic): pentru un deficit de pui al comenzii, loturile eligibile =
 * deschise, din aceeași lume (reală / simulare), alt lot decât al comenzii, același sezon, GEO-80 eligibile pentru
 * destinația comenzii, cu locuri vândabile; ordinea = data de început. Prețul rămâne cel din contract.
 */
export async function compensationProposal(order: Preorder, deficitBirds: number) {
  const current = order.lotCode ? await lotRepository.byCode(order.lotCode, { all: true }) : null;
  const season = current ? seasonOf(current) : null;
  const candidates = lotsForPreorder(await lotRepository.openForPreorder(), order)
    .filter((l) => l.code !== order.lotCode && sellableBirds(l) > 0 && (!season || seasonOf(l) === season));
  const { lots } = await geoEligibleLots(order, candidates);
  return compensate({
    deficitBirds,
    contractPriceBaniPerKg: Math.round(order.estimate.pricePerKg * 100),
    lots: lots.map((l) => ({ lotCode: l.code, free: sellableBirds(l) })),
    acceptedDisclosureVersion: order.compensationDisclosure?.version ?? null,
  });
}
