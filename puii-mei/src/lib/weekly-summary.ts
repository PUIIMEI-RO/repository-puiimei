/**
 * C07 · rezumatul săptămânal al lotului (decizia fondatorului, 10.12.2026):
 * - pleacă AUTOMAT după ultima îngrijire a puilor din săptămână: când toți pașii zilei sunt confirmați în ultima zi de
 *   îngrijire a săptămânii (duminică, ora României, sau ultima zi de creștere a lotului, dacă vine mai devreme);
 * - la cerere, clientul vede rezumatul PARȚIAL al săptămânii în curs (incompletă, până azi), fără e-mail.
 * Pur: doar numere agregate din confirmări și jurnal; fără coordonate, costuri sau alte comenzi.
 */
import type { Lang } from "./notify";

const DAY = 86_400_000;
const utc = (d: string) => Date.parse(`${d}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Ultima zi de îngrijire a lotului (start + durata − 1), pe calendar: fără ore, deci fără eroarea de la schimbarea orei. */
export const lotLastCareDate = (startDate: string, growthDays: number) => iso(utc(startDate) + (growthDays - 1) * DAY);

/** Ziua săptămânii (1 = luni … 7 = duminică) pentru o dată AAAA-LL-ZZ. */
export const weekday = (date: string) => new Date(utc(date)).getUTCDay() || 7;

/** Zilele (luni → duminică) ale săptămânii care conține data. */
export function weekDates(date: string): string[] {
  const monday = utc(date) - (weekday(date) - 1) * DAY;
  return Array.from({ length: 7 }, (_, i) => iso(monday + i * DAY));
}

/** Ultima zi de îngrijire a săptămânii pentru lot: duminică, sau ultima zi de creștere dacă e în acea săptămână. */
export function lastCareDayOfWeek(date: string, lotLastCareDate: string): string {
  const sunday = weekDates(date)[6];
  return lotLastCareDate >= weekDates(date)[0] && lotLastCareDate < sunday ? lotLastCareDate : sunday;
}

/** Declanșatorul automat: azi e ultima zi de îngrijire a săptămânii și toți pașii zilei sunt confirmați. */
export const weekCareComplete = (today: string, lotLastCareDate: string, done: number, total: number) =>
  total > 0 && done >= total && today === lastCareDayOfWeek(today, lotLastCareDate);

export interface SummaryInput {
  lotCode: string;
  /** Ziua lotului la data rezumatului (0…) și durata creșterii. */
  lotDay: number;
  growthDays: number;
  /** Ziua până la care se face rezumatul (inclusiv). */
  upTo: string;
  partial: boolean;
  checks: { date: string; task: string }[];
  journal: { date: string; type: string; count?: number; position?: number; pen?: number; photoId?: string }[];
  /** Titlurile informativelor săptămânii pentru comanda clientului (din evidența C07). */
  notes?: string[];
}

export interface WeekSummary {
  week: string;
  from: string;
  upTo: string;
  partial: boolean;
  careDays: number;
  feedings: number;
  moves: number;
  photos: number;
  losses: number;
  lines: string[];
}

export function weekSummary(input: SummaryInput, week: string, lang: Lang = "ro"): WeekSummary {
  const days = weekDates(input.upTo);
  const inWeek = (d: string) => d >= days[0] && d <= input.upTo;
  const checks = input.checks.filter((c) => inWeek(c.date));
  const journal = input.journal.filter((e) => inWeek(e.date));
  const careDays = new Set([...checks.map((c) => c.date), ...journal.map((e) => e.date)]).size;
  const feedings = checks.filter((c) => c.task.startsWith("hrana")).length + journal.filter((e) => e.type === "hranire").length;
  const moves = journal.filter((e) => e.type === "mutare").length;
  const photos = journal.filter((e) => e.photoId).length;
  const losses = journal.filter((e) => e.type === "mortalitate").reduce((s, e) => s + (e.count ?? 0), 0);
  const elapsed = Math.round((utc(input.upTo) - utc(days[0])) / DAY) + 1;
  const day = Math.min(input.lotDay + 1, input.growthDays);
  const ro = [
    input.partial ? `Săptămâna în curs, incompletă (${days[0]} – ${input.upTo}).` : `Săptămâna ${days[0]} – ${input.upTo}.`,
    `Lotul ${input.lotCode}: ziua ${day} din ${input.growthDays}.`,
    `Îngrijire notată în ${careDays} din ${elapsed} zile; ${feedings} hrăniri.`,
    `Mutări ale țarcurilor: ${moves}; fotografii noi: ${photos}.`,
    losses ? `Pierderi notate: ${losses} pui (efectul pe comanda ta îl vezi pe pagina comenzii).` : "Nicio pierdere notată.",
    ...(input.notes ?? []).map((n) => `• ${n}`),
  ];
  const en = [
    input.partial ? `Current week, incomplete (${days[0]} – ${input.upTo}).` : `Week ${days[0]} – ${input.upTo}.`,
    `Batch ${input.lotCode}: day ${day} of ${input.growthDays}.`,
    `Care recorded on ${careDays} of ${elapsed} days; ${feedings} feedings.`,
    `Pen moves: ${moves}; new photos: ${photos}.`,
    losses ? `Losses recorded: ${losses} chicks (the effect on your order is on the order page).` : "No losses recorded.",
    ...(input.notes ?? []).map((n) => `• ${n}`),
  ];
  return { week, from: days[0], upTo: input.upTo, partial: input.partial, careDays, feedings, moves, photos, losses, lines: lang === "en" ? en : ro };
}
