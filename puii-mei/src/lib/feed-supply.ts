/**
 * CP-PROD-APR-20261211 · GL-APR-001: aprovizionarea integrală cu furaje pe țarc, pentru tot ciclul. Model pur.
 *
 * - Necesarul unui țarc = efectivul confirmat × necesarul aprobat pe pui, pe fiecare fază a schemei versionate.
 *   Fără rezervă procentuală implicită și fără reaprovizionare periodică standard; excepțiile se documentează.
 * - Recepția se face integral, pe țarc și pe fază (lot de furaj → țarc → lot de pui). Consumul și pierderile se notează
 *   separat; stocul = primit − consumat − pierdut, fără dublă contabilizare.
 * - Spațiul de depozitare al gospodăriei e verificat și dimensionat pentru necesarul integral simultan al lotului.
 * - Gărzile pornirii unui țarc: schema aprobată, recepția integrală a țarcului, spațiul verificat. Până la aprobarea
 *   schemei de către MASTER, gărzile doar avertizează (schema e o propunere, nu o normă validată).
 */

export interface FeedPhase {
  key: string;
  label: string;
  /** Zilele lotului, inclusiv (1 = prima zi). */
  fromDay: number;
  toDay: number;
  /** Furaj pe pui pentru toată faza, în grame (întreg: cantitate exactă, fără rotunjiri ascunse). */
  gramsPerBird: number;
  feedType: string;
}

export interface FeedSchema {
  id: string;
  version: string;
  /** „propusă” = draft, gărzile doar avertizează; „aprobată” = validată competent și aplicată de MASTER. */
  status: "propusă" | "aprobată";
  plannedDays: number;
  /**
   * Fereastra de sacrificare (fondator, 13.12.2026: „e bine să existe”): zilele de după ciclul planificat în care lotul
   * se mai poate sacrifica (ex. 5 → zilele 61–65). Necesarul de furaje acoperă și fereastra (faza `fereastra`), deci
   * avansul o include. Lipsă = 0 (schemele salvate înainte de 14.12.2026).
   */
  windowDays?: number;
  phases: FeedPhase[];
  source: string;
  approvedAt?: string;
  approvedBy?: string;
}

/**
 * Schema propusă (Claude, 12.12.2026), din seriile reale ale fondatorului (docs/architecture/DATE-REALE-SERII-2026.md):
 * - zilele 0–20: 175 kg pentru 120 de broileri + 60 ISA Brown, din care ~30 kg ISA → 145 / 120 ≈ 1,2 kg / broiler;
 * - până în ziua 65: ~1,1 t, adică 8,5–9 kg / broiler (media 8,75); carcasa ~3,7 kg (3,3–4,4 kg).
 * Zilele 21–65 (7,55 kg în 45 de zile) se repartizează cu un consum zilnic în creștere liniară (~100 g → ~235 g):
 * zilele 22–42 ≈ 2,8 kg, zilele 43–60 ≈ 3,5 kg (zilele 61–65, ≈ 1,15 kg, ies din ciclul de 60). Total 7,5 kg / pui.
 * Calcul derivat din date reale, nu normă: de confirmat de fondator / specialist înainte de aprobare.
 */
/** Codul fazei care acoperă fereastra de sacrificare. */
export const WINDOW_PHASE = "fereastra";

export const PROPOSED_FEED_SCHEMA: FeedSchema = {
  id: "FURAJ-60",
  version: "2026-12-14-serii-2026-60z-fereastra-5z",
  status: "propusă",
  plannedDays: 60,
  windowDays: 5,
  phases: [
    { key: "starter", label: "Starter (interior)", fromDay: 1, toDay: 21, gramsPerBird: 1200, feedType: "starter" },
    { key: "crestere", label: "Creștere (exterior / interior mărit iarna)", fromDay: 22, toDay: 42, gramsPerBird: 2800, feedType: "creștere (broiler faza 2)" },
    { key: "finisare", label: "Finisare", fromDay: 43, toDay: 60, gramsPerBird: 3500, feedType: "finisare" },
    { key: WINDOW_PHASE, label: "Fereastra de sacrificare", fromDay: 61, toDay: 65, gramsPerBird: 1150, feedType: "finisare" },
  ],
  source: "Din seriile reale 2026 ale fondatorului: 1,2 kg / broiler în zilele 0–20, 8,75 kg până în ziua 65, carcasă ~3,7 kg → 7,5 kg până în ziua 60 (consum zilnic în creștere liniară) + 1,15 kg în fereastra de sacrificare (zilele 61–65) = 8,65 kg. De confirmat înainte de aprobare.",
};

/** Schema e coerentă: faze contigue de la ziua 1 la ultima zi a ciclului, cantități pozitive. */
export function validateSchema(s: FeedSchema): string[] {
  const errors: string[] = [];
  const phases = [...s.phases].sort((a, b) => a.fromDay - b.fromDay);
  if (!phases.length) errors.push("Schema nu are faze.");
  let next = 1;
  for (const p of phases) {
    if (!p.key || !p.label) errors.push("Fiecare fază are nevoie de cod și nume.");
    if (p.fromDay !== next) errors.push(`Faza „${p.label}” trebuie să înceapă în ziua ${next}.`);
    if (p.toDay < p.fromDay) errors.push(`Faza „${p.label}” se termină înainte să înceapă.`);
    if (!Number.isInteger(p.gramsPerBird) || p.gramsPerBird <= 0) errors.push(`Faza „${p.label}”: cantitatea pe pui trebuie să fie un număr pozitiv de grame.`);
    next = p.toDay + 1;
  }
  const days = coveredDays(s);
  if (!Number.isInteger(s.windowDays ?? 0) || (s.windowDays ?? 0) < 0 || (s.windowDays ?? 0) > 30) errors.push("Fereastra de sacrificare are între 0 și 30 de zile.");
  if (phases.length && next - 1 !== days) errors.push(`Fazele trebuie să acopere exact ${days} de zile (acum ${next - 1}).`);
  return errors;
}

export const totalGramsPerBird = (s: FeedSchema) => s.phases.reduce((t, p) => t + p.gramsPerBird, 0);

/** Zilele acoperite de necesar: ciclul planificat + fereastra de sacrificare. */
export const coveredDays = (s: FeedSchema) => s.plannedDays + (s.windowDays ?? 0);

/** Furajul pe pui pentru tot ciclul, cu fereastra inclusă (kg). Formula unică folosită de avans și de toate afișările. */
export const feedKgPerBird = (s: FeedSchema) => totalGramsPerBird(s) / 1000;

/**
 * MASTER: schimbă fereastra de sacrificare. Faza `fereastra` se mută / redimensionează după ultima zi a ciclului;
 * cu 0 zile dispare. `gramsPerBird` = furajul pe pui pentru toată fereastra.
 */
export function withWindow(s: FeedSchema, windowDays: number, gramsPerBird: number): FeedSchema {
  const base = s.phases.filter((p) => p.key !== WINDOW_PHASE);
  if (windowDays <= 0) return { ...s, windowDays: 0, phases: base };
  const prev = s.phases.find((p) => p.key === WINDOW_PHASE);
  const phase: FeedPhase = { key: WINDOW_PHASE, label: prev?.label ?? "Fereastra de sacrificare", feedType: prev?.feedType ?? "finisare", fromDay: s.plannedDays + 1, toDay: s.plannedDays + windowDays, gramsPerBird };
  return { ...s, windowDays, phases: [...base, phase] };
}

/** Fereastra de sacrificare a unui lot: de la ziua planificată (pornire + durată) până la ultima zi a ferestrei. */
export function slaughterWindow(lot: { startDate: string; growthDays: number }, windowDays: number) {
  const start = new Date(`${lot.startDate}T00:00:00Z`);
  const day = (n: number) => new Date(start.getTime() + n * 86400_000).toISOString().slice(0, 10);
  return { from: day(lot.growthDays), to: day(lot.growthDays + Math.max(0, windowDays)) };
}

export interface PenRequirement {
  pen: number;
  birds: number;
  phases: { key: string; label: string; grams: number }[];
  grams: number;
}

/** Necesarul exact al unui țarc: efectivul confirmat × necesarul pe pui, pe fiecare fază. */
export function penRequirement(pen: number, birds: number, s: FeedSchema): PenRequirement {
  const phases = s.phases.map((p) => ({ key: p.key, label: p.label, grams: birds * p.gramsPerBird }));
  return { pen, birds, phases, grams: phases.reduce((t, p) => t + p.grams, 0) };
}

export interface FeedReception {
  id: string;
  lotCode: string;
  farmSlug: string;
  pen: number;
  phase: string;
  grams: number;
  /** Lotul de furaj (de la furnizor), pentru trasabilitatea lot furaj → țarc → lot pui. */
  feedLot: string;
  supplier: string;
  at: string;
  by: string;
  /** Recepție prin depozit temporar contractat (doar pentru furaje), înainte de livrarea în gospodărie. */
  viaDepot?: string;
  /** Comanda de aprovizionare din care vine recepția (pasul 5), dacă există. */
  poNumber?: string;
}

export interface FeedMovement {
  id: string;
  lotCode: string;
  pen: number;
  phase: string;
  kind: "consum" | "pierdere";
  grams: number;
  /** Motivul pierderii (ML08.14), doar la „pierdere”: deteriorat, expirat, vărsat… */
  lossKind?: "deteriorat" | "expirat" | "varsat" | "rozatoare" | "altul";
  note?: string;
  at: string;
  by: string;
}

export interface PenFeedState extends PenRequirement {
  received: Record<string, number>;
  consumed: number;
  lost: number;
  /** Stocul țarcului = primit − consumat − pierdut. */
  stock: number;
  /** Ce mai trebuie recepționat, pe fază (0 dacă e complet). */
  missing: { key: string; label: string; grams: number }[];
  complete: boolean;
}

export function penFeedState(req: PenRequirement, receptions: FeedReception[], movements: FeedMovement[]): PenFeedState {
  const mine = receptions.filter((r) => r.pen === req.pen);
  const received: Record<string, number> = {};
  for (const r of mine) received[r.phase] = (received[r.phase] ?? 0) + r.grams;
  const moves = movements.filter((m) => m.pen === req.pen);
  const consumed = moves.filter((m) => m.kind === "consum").reduce((t, m) => t + m.grams, 0);
  const lost = moves.filter((m) => m.kind === "pierdere").reduce((t, m) => t + m.grams, 0);
  const missing = req.phases.map((p) => ({ key: p.key, label: p.label, grams: Math.max(0, p.grams - (received[p.key] ?? 0)) })).filter((m) => m.grams > 0);
  const totalReceived = Object.values(received).reduce((t, g) => t + g, 0);
  return { ...req, received, consumed, lost, stock: totalReceived - consumed - lost, missing, complete: missing.length === 0 };
}

export interface FeedStorage {
  farmSlug: string;
  /** Capacitatea declarată de gospodar, în kg. */
  declaredKg: number;
  /** Verificată de manager / Admin (cu data): doar capacitatea verificată contează la pornire. */
  verifiedKg?: number;
  verifiedAt?: string;
  verifiedBy?: string;
  /** Spațiu fizic comun cu alte loturi, cu alocare distinctă pe lot și țarc. */
  shared: boolean;
  note?: string;
}

export interface FeedException {
  id: string;
  lotCode: string;
  pen: number;
  reason: string;
  at: string;
  by: string;
}

export interface StartCheck {
  /** Pornirea e permisă. */
  ok: boolean;
  /** Gărzile se aplică (schema aprobată) sau doar avertizează (schema propusă). */
  enforced: boolean;
  problems: string[];
  exception?: FeedException;
}

/**
 * Gărzile pornirii unui țarc: recepția integrală a țarcului și spațiul verificat pentru necesarul integral simultan
 * al lotului. O excepție documentată (Admin, cu motiv) permite pornirea și rămâne în evidență.
 */
export function startCheck(input: { schema: FeedSchema; pen: PenFeedState; lotRequirementGrams: number; storage: FeedStorage | null; exception?: FeedException }): StartCheck {
  const problems: string[] = [];
  if (input.schema.status !== "aprobată") problems.push("Schema de furaje nu e aprobată de MASTER (gărzile doar avertizează).");
  if (!input.pen.complete) problems.push(`Țarcul ${input.pen.pen}: lipsesc ${input.pen.missing.map((m) => `${fmtKg(m.grams)} ${m.label.toLowerCase()}`).join(", ")}.`);
  const verified = input.storage?.verifiedKg ?? 0;
  if (!input.storage?.verifiedAt) problems.push("Spațiul de depozitare a furajelor nu e verificat.");
  else if (verified * 1000 < input.lotRequirementGrams) problems.push(`Spațiul verificat (${verified} kg) e sub necesarul integral al lotului (${fmtKg(input.lotRequirementGrams)}).`);
  const enforced = input.schema.status === "aprobată";
  const blocking = problems.filter((p) => !p.startsWith("Schema de furaje"));
  return { ok: !enforced || blocking.length === 0 || Boolean(input.exception), enforced, problems, exception: input.exception };
}

export const fmtKg = (grams: number) => `${(grams / 1000).toLocaleString("ro-RO", { maximumFractionDigits: 1 })} kg`;

/** GL-LOG-001: depozitele temporare sunt numai pentru furaje; puii merg gospodărie → curier → client. */
export function assertFeedOnlyDepot(kind: "furaje" | "pui"): void {
  if (kind !== "furaje") throw new Error("Depozitele temporare sunt doar pentru furaje: puii merg direct gospodărie → curier frigorific → client.");
}
