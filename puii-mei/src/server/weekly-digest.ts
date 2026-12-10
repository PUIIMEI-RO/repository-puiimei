import "server-only";
import type { Lot, Preorder } from "@/lib/domain";
import { lotDay } from "@/lib/lots";
import { isoWeek, type NotifyRecord } from "@/lib/notify";
import { todayRo } from "@/lib/today-ro";
import { lastCareDayOfWeek, lotLastCareDate as lastCareDate, weekCareComplete, weekDates, weekSummary, type WeekSummary } from "@/lib/weekly-summary";
import { store } from "./db/store";
import { careToday } from "./care";
import { notify, notifyLog, prefsOf, recipientKey } from "./notify";
import { lotRepository } from "./repositories/catalog";
import { careCheckRepository } from "./repositories/care-checks";
import { growthLogRepository } from "./repositories/growth-log";
import { preorderRepository } from "./repositories/preorders";

/**
 * C07 · rezumatul săptămânal al lotului (decizia fondatorului, 10.12.2026): pleacă automat după ultima îngrijire a
 * puilor din săptămână; la cerere, clientul vede rezumatul parțial al săptămânii în curs. Un singur rezumat pe
 * comandă, lot și săptămână (cheia evenimentului `rezumat:<lot>:<săptămână>`).
 */
const ACTIVE: Preorder["status"][] = ["confirmata", "alocata-lot", "in-livrare"];

/** Ultima zi de îngrijire a lotului (ultima zi de creștere), pe calendar. */
const lotLastCareDate = (lot: Lot) => lastCareDate(lot.startDate, lot.growthDays);

const roMidday = (date: string) => new Date(`${date}T10:00:00Z`);

async function summaryFor(lot: Lot, order: Preorder, upTo: string, partial: boolean): Promise<WeekSummary> {
  const dates = weekDates(upTo).filter((d) => d <= upTo);
  const week = isoWeek(roMidday(upTo));
  const [checks, journal, records, prefs] = await Promise.all([
    careCheckRepository.forDay(lot.farmSlug, dates),
    growthLogRepository.byLot(lot.code),
    notifyLog.byOrder(order.id),
    prefsOf(recipientKey(order)),
  ]);
  const notes = records.filter((r) => r.digestWeek === week && r.channels.some((c) => c.channel === "rezumat")).map((r) => r.title);
  return weekSummary(
    {
      lotCode: lot.code,
      lotDay: Math.max(0, lotDay(lot, roMidday(upTo))),
      growthDays: lot.growthDays,
      upTo,
      partial,
      checks: checks.filter((c) => c.lotCode === lot.code),
      journal: journal.filter((e) => e.lotCode === lot.code),
      notes,
    },
    week,
    prefs.lang,
  );
}

/** La cerere (pagina clientului): rezumatul parțial al săptămânii în curs, până azi. Nu trimite nimic. */
export async function partialWeekSummary(order: Preorder, now = new Date()): Promise<WeekSummary | null> {
  if (!order.lotCode) return null;
  const lot = await lotRepository.byCode(order.lotCode, { all: true });
  if (!lot) return null;
  const today = todayRo(now);
  const last = lotLastCareDate(lot);
  const upTo = today > last ? last : today;
  if (upTo < lot.startDate) return null; // lotul n-a început
  return summaryFor(lot, order, upTo, upTo < lastCareDayOfWeek(upTo, last));
}

/** Trimite rezumatul săptămânii lotului fiecărui client activ al lotului și închide informativele intrate în el. */
export async function sendLotWeekDigest(lot: Lot, date: string) {
  const week = isoWeek(roMidday(date));
  const orders = (await preorderRepository.byLots([lot.code])).filter((o) => ACTIVE.includes(o.status));
  let sent = 0;
  for (const order of orders) {
    const s = await summaryFor(lot, order, date, false);
    const r = await notify({ event: "rezumat-saptamanal", eventKey: `rezumat:${lot.code}:${week}`, order, params: { lotCode: lot.code, extra: s.lines.join("\n") } });
    if (!r) continue; // deja trimis pentru această săptămână
    sent++;
    const email = r.channels.find((c) => c.channel === "email");
    for (const rec of (await notifyLog.byOrder(order.id)).filter((x) => x.digestWeek === week)) {
      await store.transact<NotifyRecord, void>("notify-log", rec.id, (cur) => ({
        patch: cur ? { channels: cur.channels.map((c) => (c.channel === "rezumat" && c.state === "in-rezumat" ? { ...c, state: "rezumat-trimis" as const, outboxId: email?.outboxId } : c)) } : undefined,
        result: undefined,
      }));
    }
  }
  return { week, orders: orders.length, sent };
}

/**
 * Declanșatorul automat, chemat după fiecare confirmare de îngrijire (pas „Făcut” sau notare în jurnal): dacă azi e
 * ultima zi de îngrijire a săptămânii pentru lot și toți pașii zilei sunt confirmați, pleacă rezumatul. Nu aruncă:
 * o eroare aici nu anulează confirmarea gospodarului.
 */
export async function afterCareProgress(lotCode: string, now = new Date()) {
  try {
    const lot = await lotRepository.byCode(lotCode, { all: true });
    if (!lot) return null;
    const today = todayRo(now);
    const state = (await careToday([lot.farmSlug], { now })).get(lot.farmSlug)?.find((x) => x.lot.code === lot.code);
    if (!state || !weekCareComplete(today, lotLastCareDate(lot), state.done, state.total)) return null;
    return await sendLotWeekDigest(lot, today);
  } catch (err) {
    console.error("[puii-mei] rezumatul săptămânal a eșuat", err);
    return null;
  }
}

/** Verificarea rulează DUPĂ commit-ul confirmării: o eroare aici nu poate anula confirmarea gospodarului. */
export async function scheduleWeekDigestCheck(lotCode: string, now = new Date()) {
  await store.afterCommit(async () => {
    await afterCareProgress(lotCode, now);
  });
}
