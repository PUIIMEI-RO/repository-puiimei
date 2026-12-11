import "server-only";
import { canMigrate, legacyLots } from "@/lib/cycle-migration";
import { CYCLE_POLICY } from "@/lib/rotation";
import { todayRo } from "@/lib/today-ro";
import { lotRepository } from "./repositories/catalog";
import { preorderRepository } from "./repositories/preorders";

/** Rezervările reale ale unor loturi: câmpul lotului și precomenzile active, oricare e mai mare. */
async function reservedOf(codes: string[]) {
  const orders = codes.length ? await preorderRepository.byLots(codes) : [];
  const byLot = new Map<string, number>();
  for (const o of orders) if (o.status !== "anulata" && o.lotCode) byLot.set(o.lotCode, (byLot.get(o.lotCode) ?? 0) + o.birds);
  return byLot;
}

/** CP-PROD-APR: loturile neîncepute cu durata veche (≠ politica curentă), cu propunerea de migrare. */
export async function legacyLotInventory(now = new Date()) {
  const today = todayRo(now);
  const candidates = (await lotRepository.list({ all: true })).filter((l) => l.startDate > today && l.growthDays !== CYCLE_POLICY.plannedDays);
  const reserved = await reservedOf(candidates.map((l) => l.code));
  return legacyLots(
    candidates.map((l) => ({ code: l.code, farmSlug: l.farmSlug, startDate: l.startDate, growthDays: l.growthDays, reservedBirds: Math.max(l.reservedBirds ?? 0, reserved.get(l.code) ?? 0) })),
    today,
    CYCLE_POLICY.plannedDays,
  );
}

/** Migrarea explicită a unui lot la durata politicii curente; garda se reverifică acum. */
export async function migrateLotCycle(code: string, now = new Date()) {
  const lot = await lotRepository.byCode(code, { all: true });
  if (!lot) throw new Error("Lotul nu există.");
  const reserved = (await reservedOf([code])).get(code) ?? 0;
  const check = canMigrate({ code, farmSlug: lot.farmSlug, startDate: lot.startDate, growthDays: lot.growthDays, reservedBirds: Math.max(lot.reservedBirds ?? 0, reserved) }, todayRo(now), CYCLE_POLICY.plannedDays);
  if (!check.ok) throw new Error(check.error);
  await lotRepository.update(code, { growthDays: CYCLE_POLICY.plannedDays });
  return { from: lot.growthDays, to: CYCLE_POLICY.plannedDays, policy: `${CYCLE_POLICY.id}@${CYCLE_POLICY.version}` };
}
