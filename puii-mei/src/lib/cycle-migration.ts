/**
 * CP-PROD-APR-20261211 (GL-PROD-001): politica implicită devine 60 de zile, fără modificări retroactive. Loturile
 * începute, contractele active și datele istorice de 70 de zile rămân cum sunt. Loturile NEÎNCEPUTE cu durata veche se
 * inventariază, iar migrarea se face explicit, lot cu lot, cu confirmare și audit. Un lot cu rezervări are contracte
 * cu termene calculate pe durata veche: îl mută doar o modificare de contract (C02), nu migrarea.
 */
export interface LegacyLotInput {
  code: string;
  farmSlug: string;
  startDate: string;
  growthDays: number;
  reservedBirds: number;
}

export interface LegacyLot extends LegacyLotInput {
  /** Poate fi migrat acum (neînceput, fără rezervări). */
  migratable: boolean;
  reason: string;
}

export function legacyLots(lots: LegacyLotInput[], today: string, plannedDays: number): LegacyLot[] {
  return lots
    .filter((l) => l.startDate > today && l.growthDays !== plannedDays)
    .map((l) => ({
      ...l,
      migratable: l.reservedBirds === 0,
      reason: l.reservedBirds === 0 ? `neînceput, fără rezervări: se poate trece la ${plannedDays} de zile` : `${l.reservedBirds} pui rezervați: termenele sunt în contracte, mutarea cere modificare de contract (C02)`,
    }))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/** Garda migrării, verificată din nou pe server în momentul confirmării. */
export function canMigrate(l: LegacyLotInput, today: string, plannedDays: number): { ok: true } | { ok: false; error: string } {
  if (l.startDate <= today) return { ok: false, error: "Lotul a început: durata nu se schimbă retroactiv." };
  if (l.growthDays === plannedDays) return { ok: false, error: `Lotul are deja ${plannedDays} de zile.` };
  if (l.reservedBirds > 0) return { ok: false, error: "Lotul are rezervări: mutarea cere modificare de contract." };
  return { ok: true };
}
