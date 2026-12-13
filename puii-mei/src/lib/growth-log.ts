import type { Lot } from "./domain";
import { GROWTH } from "./growth.ts";
import { seasonOf } from "./economy-v2.ts";
import { plannedPosition } from "./rotation.ts";

/** Ce notează gospodarul în jurnalul de creștere (transparență totală). */
export type GrowthEntryType = "mutare" | "interior-vreme" | "hranire" | "apa" | "tratament" | "curatenie" | "asternut" | "mortalitate" | "poza" | "veterinar" | "verificare-traseu" | "altele";

export const growthEntryLabels: Record<GrowthEntryType, string> = {
  mutare: "Mutarea țarcului",
  "interior-vreme": "Rămâne la interior (vremea nu permite)",
  hranire: "Hrănire",
  apa: "Apă",
  tratament: "Tratament / vaccin",
  curatenie: "Curățenie",
  asternut: "Schimbarea așternutului",
  mortalitate: "Pierderi (pui morți)",
  poza: "Poza săptămânii",
  veterinar: "Verificare veterinară",
  "verificare-traseu": "Traseul țarcului verificat în teren (manager)",
  altele: "Altă intervenție",
};

export interface GrowthEntry {
  id: string;
  lotCode: string;
  farmSlug: string;
  /** Țarcul (1…n); lipsă = tot lotul. */
  pen?: number;
  type: GrowthEntryType;
  /** Ziua la care se referă (AAAA-LL-ZZ). */
  date: string;
  /** Momentul înregistrării. */
  at: string;
  note: string;
  /** Pentru pierderi: câți pui. */
  count?: number;
  /** G05: amplasamentul din circuitul de 14 confirmat la mutare (declarativ, NU măsurătoare GPS). */
  position?: number;
  /** Poziția GPS (doar notările vechi; mutarea nu mai cere GPS — CP-GC01 G05). */
  lat?: number;
  lng?: number;
  photoId?: string;
  vetName?: string;
  by: string;
}

const DAY = 86_400_000;
const d = (iso: string) => Date.parse(`${iso.slice(0, 10)}T12:00:00Z`);
const today = (now: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(now); // ziua din România, nu UTC

/** Ziua de viață a puilor din țarc (de la pornire). */
export const penAgeDays = (startDate: string, now = new Date()) => Math.floor((d(today(now)) - d(startDate)) / DAY);

/**
 * G05: amplasamentul planificat azi pentru țarc, după calendar (ziua lotului = vârsta + 1). Rotația începe în prima zi
 * afară (ziua 22, decizia fondatorului 13.12.2026); înainte de ea nu există amplasament.
 */
export const penPlannedPosition = (startDate: string, now = new Date()) => plannedPosition(penAgeDays(startDate, now) + 1);

/** Acțiunea de teren datorată în ziua cerută pentru un țarc deja pornit. */
export function dailyPenWork(lot: Lot, startDate: string, now = new Date()): "mutare" | "asternut" | null {
  const age = penAgeDays(startDate, now);
  if (!Number.isFinite(age) || age < 0 || age >= lot.growthDays) return null;
  const season = seasonOf(lot);
  if (season === "iarna") return "asternut";
  return season === "vara" && age >= GROWTH.indoorDays ? "mutare" : null;
}

export interface GrowthAlert {
  id: string;
  lotCode: string;
  farmSlug: string;
  pen?: number;
  kind: "mutare" | "poza";
  text: string;
}

/**
 * Decizia fondatorului (13.12.2026): rotația celor 14 amplasamente e doar pentru țarcul afară, după ziua 21 „sau cum
 * permite vremea”. O zi în care gospodarul notează că țarcul rămâne la interior din cauza vremii ține locul mutării:
 * nu e restanță și nu avansează circuitul.
 */
export const MOVE_OR_WEATHER: GrowthEntryType[] = ["mutare", "interior-vreme"];

/**
 * Alertele de monitorizare pentru loturile în creștere:
 * - țarcul de pe pășune (de la ziua 21) nemutat ieri sau azi;
 * - lipsa pozei săptămânale (la fiecare 7 zile de la pornirea primului țarc).
 */
export function growthAlerts(lots: Lot[], entries: GrowthEntry[], now = new Date()): GrowthAlert[] {
  const alerts: GrowthAlert[] = [];
  for (const lot of lots) {
    const starts = lot.penStarts ?? [];
    if (!starts.length) continue;
    const mine = entries.filter((e) => e.lotCode === lot.code);
    const lotAge = penAgeDays(starts[0].date, now);
    if (lotAge < 0 || lotAge >= lot.growthDays) continue;

    for (const s of starts) {
      const age = penAgeDays(s.date, now);
      if (age <= GROWTH.indoorDays || dailyPenWork(lot, s.date, now) !== "mutare") continue;
      const last = mine.filter((e) => MOVE_OR_WEATHER.includes(e.type) && e.pen === s.n).map((e) => e.date).sort().at(-1);
      // Prima mutare e datorată de a doua zi pe pășune; apoi zilnic (alertă dacă lipsește și ieri).
      const since = last ? penAgeDays(last, now) : age - GROWTH.indoorDays;
      if (since >= 2) {
        alerts.push({
          id: `mutare:${lot.code}:${s.n}`,
          lotCode: lot.code,
          farmSlug: lot.farmSlug,
          pen: s.n,
          kind: "mutare",
          text: last ? `Țarcul ${s.n} nu a mai fost mutat din ${last} (${since} zile).` : `Țarcul ${s.n} e pe pășune de ${since} zile și nu are nicio mutare notată.`,
        });
      }
    }

    const lastPhoto = mine.filter((e) => e.type === "poza").map((e) => e.date).sort().at(-1);
    const sincePhoto = penAgeDays(lastPhoto ?? starts[0].date, now);
    if (sincePhoto > 7) {
      alerts.push({
        id: `poza:${lot.code}`,
        lotCode: lot.code,
        farmSlug: lot.farmSlug,
        kind: "poza",
        text: lastPhoto ? `Poza săptămânii lipsește: ultima e din ${lastPhoto} (${sincePhoto} zile).` : `Poza săptămânii lipsește (lotul are ${sincePhoto} zile).`,
      });
    }
  }
  return alerts;
}

/**
 * G05: câte zile de mutare a avut țarcul până azi inclusiv (după perioada de interior, doar vara). `weatherDays`: zilele
 * notate „rămâne la interior (vremea)” — nu se cer mutări în ele.
 */
export function expectedMoves(lot: Lot, startDate: string, now = new Date(), weatherDays: number = 0): number {
  const age = penAgeDays(startDate, now);
  let n = 0;
  for (let a = 1; a <= Math.min(age, lot.growthDays - 1); a++) {
    if (dailyPenWork(lot, startDate, new Date(d(startDate) + a * DAY)) === "mutare") n++;
  }
  return Math.max(0, n - weatherDays);
}
