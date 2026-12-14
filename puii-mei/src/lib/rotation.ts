/**
 * G05 (CP-GC01 §4, GC-04): rotația de vară a țarcului mobil pe un circuit închis de 14 amplasamente adiacente.
 * Decizia fondatorului (13.12.2026): rotația e doar pentru țarcul afară, după ziua 21 (sau cum permite vremea). Prima zi
 * afară (ziua 22 a lotului) = amplasamentul 1; apoi câte unul pe zi, iar după 14 revine pe 1 (circuit închis). Pe 60 de
 * zile: 39 de zile afară = 2 rotații complete și 11 poziții. Pe teren, circuitul avansează doar la mutările confirmate. Pur, fără GPS: gospodarul confirmă mutarea pe poziția
 * zilei cu fotografie și oră; poziția confirmată e declarativă, nu o măsurătoare.
 * Parametrii sunt versionați (MASTER îi va gestiona); valorile vin din CP-GC01 și rămân de validat veterinar înainte de pilot.
 */
export const CYCLE_POLICY = {
  id: "G05-CICLU",
  version: "2026-12-13",
  /** Durata planificată a creșterii (nu e o autorizație automată de sacrificare). */
  plannedDays: 60,
  /** Numărul de amplasamente din circuitul de vară. */
  positions: 14,
  /** Ziua lotului de la care se numără rotația: prima zi afară, după cele 21 de zile la interior (fondator, 13.12.2026). */
  rotationStartDay: 22,
} as const;
export type CyclePolicy = { id: string; version: string; plannedDays: number; positions: number; rotationStartDay: number };

/** Ziua de rotație (1-based) pentru ziua lotului; 0 înainte de începerea rotației. */
export function rotationDay(lotDay: number, policy: CyclePolicy = CYCLE_POLICY): number {
  if (!Number.isFinite(lotDay)) return 0;
  const d = Math.floor(lotDay) - policy.rotationStartDay + 1;
  return d >= 1 ? d : 0;
}

/** Poziția planificată (1…positions) pentru ziua lotului; null înainte de rotație sau după durata planificată. */
export function plannedPosition(lotDay: number, policy: CyclePolicy = CYCLE_POLICY): number | null {
  const d = rotationDay(lotDay, policy);
  if (d < 1 || lotDay > policy.plannedDays) return null;
  return ((d - 1) % policy.positions) + 1;
}

/** Rotațiile complete (circuitul parcurs integral) până la sfârșitul zilei date. */
export function completedRotations(lotDay: number, policy: CyclePolicy = CYCLE_POLICY): number {
  return Math.floor(Math.min(rotationDay(lotDay, policy), rotationDay(policy.plannedDays, policy)) / policy.positions);
}

/** Planul complet al ciclului: zi → poziție (pentru afișare și pentru verificarea circuitului închis). */
export function rotationPlan(policy: CyclePolicy = CYCLE_POLICY): { day: number; position: number }[] {
  const out: { day: number; position: number }[] = [];
  for (let day = 1; day <= policy.plannedDays; day++) {
    const position = plannedPosition(day, policy);
    if (position) out.push({ day, position });
  }
  return out;
}

/**
 * Circuitul definit pe plan (la înrolare, de managerul local): fiecare amplasament are un vecin următor; trebuie să fie
 * închis (ultimul → primul) și să conțină exact pozițiile 1…N o singură dată. Fără geometrie aici: adiacența fizică se
 * verifică pe planul măsurat (GIS-01).
 */
export function validCircuit(order: number[], positions = CYCLE_POLICY.positions): string | null {
  if (order.length !== positions) return `Circuitul are ${order.length} amplasamente; trebuie ${positions}.`;
  const seen = new Set(order);
  if (seen.size !== positions || order.some((p) => !Number.isInteger(p) || p < 1 || p > positions)) return `Amplasamentele trebuie să fie 1…${positions}, fiecare o singură dată.`;
  return null;
}

/**
 * G05 (fondator, 09.12.2026): țarcul trece pe URMĂTORUL amplasament simulat la fiecare mutare confirmată în jurnal (nu
 * după calendar). În ziua pornirii stă pe amplasamentul 1; prima mutare → 2; după 14 → 1 (circuit închis).
 */
export function nextPosition(current: number | null | undefined, positions = CYCLE_POLICY.positions): number {
  const c = current && current >= 1 && current <= positions ? current : 1;
  return (c % positions) + 1;
}

export interface RouteStep { date: string; position: number }

/**
 * Traseul din teren al unui țarc (mutările confirmate, în ordine) comparat cu cel proiectat. `expectedMoves` = câte
 * zile de mutare au trecut până azi (după perioada de interior). `closed` = cel puțin 14 mutări confirmate (țarcul a
 * revenit pe amplasamentul 1). `behind` = mutări lipsă față de zilele de mutare.
 */
export function routeProgress(steps: RouteStep[], expectedMoves: number, policy: CyclePolicy = CYCLE_POLICY) {
  const moves = steps.length;
  const current = moves ? steps[moves - 1].position : 1;
  return { moves, current, closed: moves >= policy.positions, behind: Math.max(0, expectedMoves - moves) };
}
