import "server-only";
import { createHash } from "node:crypto";
import type { Preorder } from "@/lib/domain";
import {
  CATALOG,
  dedupKey,
  defaultPrefs,
  isoWeek,
  plan,
  render,
  smsText,
  weeklyDigest,
  type ChannelRecord,
  type NotifyEvent,
  type NotifyPrefs,
  type NotifyRecord,
  type TemplateParams,
} from "@/lib/notify";
import { site } from "@/lib/site";
import { store } from "./db/store";
import { deliverInApp } from "./inbox";
import { enqueue } from "./outbox";

/**
 * C07 · dispecerul de notificări: un eveniment canonic → plan pe canale (lib/notify) → outbox (e-mail / SMS, cu
 * reîncercări) + cutia din aplicație, și o înregistrare în evidența comunicărilor (`notify-log`). Deduplicarea se face
 * pe cheia evenimentului: același eveniment pentru același destinatar nu pleacă a doua oară. Preferințele și acordul
 * comercial se citesc la expediere (nu la abonare), deci o retragere oprește imediat trimiterea.
 */
const PREFS = "notify-prefs";
const LOG = "notify-log";

const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 24);

/** Destinatarul: contul clientului, altfel adresa de e-mail (doar amprentă: adresa nu se copiază în evidență). */
export const recipientKey = (p: Pick<Preorder, "customerUserId" | "customer">) =>
  p.customerUserId ? `u:${p.customerUserId}` : `e:${hash(p.customer.email.trim().toLowerCase())}`;

export async function prefsOf(recipient: string): Promise<NotifyPrefs> {
  return (await store.get<NotifyPrefs>(PREFS, recipient)) ?? defaultPrefs(recipient, new Date().toISOString());
}

export async function savePrefs(recipient: string, change: (cur: NotifyPrefs) => NotifyPrefs) {
  const at = new Date().toISOString();
  return store.transact<NotifyPrefs, NotifyPrefs>(
    PREFS,
    recipient,
    (cur) => {
      const next = change(cur ?? defaultPrefs(recipient, at));
      return { patch: { ...next, id: recipient, updatedAt: at }, result: next };
    },
    defaultPrefs(recipient, at),
  );
}

export const notifyLog = {
  byOrder: async (preorderId: string) => (await store.findBy<NotifyRecord>(LOG, "preorderId", preorderId)).sort((a, b) => b.at.localeCompare(a.at)),
  byWeek: (week: string) => store.findBy<NotifyRecord>(LOG, "digestWeek", week),
  recent: async (limit = 100) => (await store.page<NotifyRecord>(LOG, { limit: 500 })).items.sort((a, b) => b.at.localeCompare(a.at)).slice(0, limit),
};

/**
 * C08: pentru o comandă legată de un cont, mesajele merg la datele de contact VERIFICATE ale contului (e-mail schimbat
 * prin cod, telefon rectificat); altfel, la cele din comandă. Comanda își păstrează datele din contract (snapshot).
 */
export async function contactOf(order: Preorder): Promise<{ email: string; phone: string; name: string }> {
  if (order.customerUserId) {
    const { userRepository } = await import("./repositories/users");
    const u = await userRepository.byId(order.customerUserId);
    if (u && u.status === "activ") return { email: u.email, phone: u.phone || order.customer.phone, name: u.name || order.customer.name };
  }
  return { email: order.customer.email, phone: order.customer.phone, name: order.customer.name };
}

export interface NotifyInput {
  event: NotifyEvent;
  /** Identitatea evenimentului (ex. `<id comandă>:alocata`): aceeași cheie ⇒ un singur mesaj pe destinatar. */
  eventKey: string;
  order: Preorder;
  params?: TemplateParams;
}

/** Trimite (sau pune în rezumat) o notificare către clientul comenzii. Întoarce înregistrarea, sau null dacă e dublură. */
export async function notify({ event, eventKey, order, params = {} }: NotifyInput): Promise<NotifyRecord | null> {
  const recipient = recipientKey(order);
  const id = hash(`${eventKey}|${recipient}|${event}`);
  if (await store.get<NotifyRecord>(LOG, id)) return null; // dublură: același eveniment, același destinatar

  const prefs = await prefsOf(recipient);
  const to = await contactOf(order);
  const contact = { account: Boolean(order.customerUserId), email: Boolean(to.email), phone: Boolean(to.phone) };
  const decided = plan(event, prefs, contact);
  const now = new Date();
  const msg = render(event, prefs.lang, { number: order.number, lotCode: order.lotCode ?? undefined, ...params });
  const href = order.trackingToken ? `/comanda/${order.trackingToken}` : undefined;
  const link = `${site.url}${href ?? ""}`;
  const spec = CATALOG[event];

  const channels: ChannelRecord[] = [];
  for (const ch of decided.now) {
    const key = dedupKey(eventKey, recipient, ch, event);
    if (ch === "in-app") {
      const inboxId = await deliverInApp([order.customerUserId!], { title: msg.subject, body: msg.body, href, priority: spec.importance === "importanta" ? "ridicata" : "normala" });
      channels.push({ channel: ch, key, state: "livrat-in-aplicatie", inboxId });
    } else if (ch === "email") {
      const hello = prefs.lang === "en" ? `Hello, ${to.name}!` : `Bună, ${to.name}!`;
      const outboxId = await enqueue("email", {
        to: to.email,
        subject: msg.subject,
        text: `${hello}\n\n${msg.body}\n\n${link}\n\nPuii mei`,
        html: `<p>${esc(hello)}</p><p>${esc(msg.body).replace(/\n/g, "<br>")}</p><p><a href="${link}">${prefs.lang === "en" ? "My order" : "Comanda mea"}</a></p><p>Puii mei</p>`,
      });
      channels.push({ channel: ch, key, state: "pus-in-coada", outboxId });
    } else {
      const outboxId = await enqueue("sms", { to: to.phone, text: smsText(msg.subject, link) });
      channels.push({ channel: ch, key, state: "pus-in-coada", outboxId });
    }
  }
  const digestWeek = decided.digest ? isoWeek(now) : undefined;
  if (digestWeek) channels.push({ channel: "rezumat", key: dedupKey(`rezumat:${digestWeek}`, recipient, "rezumat", event), state: "in-rezumat" });

  const record: NotifyRecord = {
    id,
    event,
    category: spec.category,
    importance: spec.importance,
    recipient,
    preorderId: order.id,
    at: now.toISOString(),
    title: msg.subject,
    href,
    lang: prefs.lang,
    channels,
    blocked: decided.blocked,
    digestWeek,
  };
  await store.append(LOG, record);
  return record;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* ------------------------------------------------------------------ */
/* Rezumatul săptămânal (GC08-15)                                       */
/* ------------------------------------------------------------------ */

export type DigestSender = (m: { to: string; subject: string; text: string }) => Promise<string | undefined>;
export const outboxDigestSender: DigestSender = (m) => enqueue("email", { to: m.to, subject: m.subject, text: m.text, html: `<p>${esc(m.text).replace(/\n/g, "<br>")}</p>` });

/**
 * Trimite rezumatul unei săptămâni: un e-mail pe destinatar, cu toate informativele ei. Preferința „rezumat” se
 * verifică din nou acum; ce s-a trimis se marchează (`rezumat-trimis`), deci o a doua rulare nu mai trimite nimic.
 */
export async function runWeeklyDigest(week: string, { sender = outboxDigestSender, dryRun = false } = {}) {
  const { preorderRepository } = await import("./repositories/preorders");
  const pending = (await notifyLog.byWeek(week)).filter((r) => r.channels.some((c) => c.channel === "rezumat" && c.state === "in-rezumat"));
  const byRecipient = new Map<string, NotifyRecord[]>();
  for (const r of pending) byRecipient.set(r.recipient, [...(byRecipient.get(r.recipient) ?? []), r]);

  const sent: { recipient: string; lines: number }[] = [];
  const skipped: { recipient: string; reason: string }[] = [];
  for (const [recipient, records] of byRecipient) {
    const prefs = await prefsOf(recipient);
    if (!prefs.digest) {
      skipped.push({ recipient, reason: "rezumatul oprit din preferințe" });
      continue;
    }
    const latest = [...records].sort((a, b) => b.at.localeCompare(a.at))[0];
    const order = latest.preorderId ? await preorderRepository.byId(latest.preorderId) : null;
    const addr = order ? (await contactOf(order)).email : "";
    if (!addr) {
      skipped.push({ recipient, reason: "fără adresă de e-mail" });
      continue;
    }
    const link = `${site.url}${latest.href ?? ""}`;
    const d = weeklyDigest(records.map((r) => ({ at: r.at, title: r.title })), week, prefs.lang, link);
    if (dryRun) {
      sent.push({ recipient, lines: records.length });
      continue;
    }
    const outboxId = await sender({ to: addr, subject: d.subject, text: d.text });
    for (const r of records) {
      await store.transact<NotifyRecord, void>(LOG, r.id, (cur) => ({
        patch: cur ? { channels: cur.channels.map((c) => (c.channel === "rezumat" && c.state === "in-rezumat" ? { ...c, state: "rezumat-trimis" as const, outboxId } : c)) } : undefined,
        result: undefined,
      }));
    }
    sent.push({ recipient, lines: records.length });
  }
  return { week, sent, skipped };
}

/* ------------------------------------------------------------------ */
/* Preanunț și deschiderea precomenzilor (GC08-16)                     */
/* ------------------------------------------------------------------ */

/**
 * Anunțul comercial către cei care au optat. Acordul se verifică la expediere (în `notify`, prin plan); cheia
 * evenimentului include sezonul, deci fiecare anunț pleacă o singură dată. Nu creează comenzi sau rezervări.
 */
export async function announceSeason(event: "preanunt-precomenzi" | "deschidere-precomenzi", season: string) {
  const { preorderRepository } = await import("./repositories/preorders");
  const all = await store.list<NotifyPrefs>(PREFS);
  const out = { sent: 0, duplicates: 0, blocked: 0, missing: 0 };
  for (const prefs of all.filter((p) => p.preannounce)) {
    const order = prefs.preorderId ? await preorderRepository.byId(prefs.preorderId) : null;
    if (!order) {
      out.missing++;
      continue;
    }
    const r = await notify({ event, eventKey: `${event}:${season}`, order, params: { season } });
    if (!r) out.duplicates++;
    else if (r.blocked) out.blocked++;
    else out.sent++;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Escaladarea mesajelor critice necitite (fondator, 14.12.2026: 4 ore)   */
/* ------------------------------------------------------------------ */

/** Evenimentele critice din catalog (siguranța alimentară, securitatea contului). */
const CRITICAL_EVENTS = (Object.keys(CATALOG) as NotifyEvent[]).filter((e) => CATALOG[e].critical);

/**
 * Mesajele critice rămase necitite de la `NOTIFY_POLICY.criticalUnreadHours` încolo ajung la Admin (în aplicație și pe
 * e-mailul de alertă), o singură dată pe mesaj (`escalatedAt`, rezervat atomic). „Citit” = citit în cutia din aplicație;
 * fără cont (doar e-mail / SMS), citirea nu se poate confirma, deci mesajul se escaladează la termen.
 * Rulează în jobul zilnic și la deschiderea Admin › Comunicări (cronul Vercel gratuit e doar zilnic).
 */
export async function escalateCriticalUnread(now = new Date()) {
  const { escalationDue } = await import("@/lib/notify");
  const { inboxOf } = await import("./inbox");
  const { notifyAdmins } = await import("./notifications");
  const records = await store.findBy<NotifyRecord>(LOG, "event", CRITICAL_EVENTS);
  let escalated = 0;
  for (const r of records) {
    if (r.escalatedAt) continue;
    const inApp = r.channels.find((c) => c.channel === "in-app" && c.inboxId);
    let readAt: string | undefined;
    if (inApp && r.recipient.startsWith("u:")) readAt = (await inboxOf(r.recipient.slice(2))).find((i) => i.id === inApp.inboxId)?.readAt;
    if (!escalationDue({ event: r.event, at: r.at, readAt }, now)) continue;
    const claimed = await store.transact<NotifyRecord, boolean>(LOG, r.id, (cur) => (cur && !cur.escalatedAt ? { patch: { escalatedAt: now.toISOString() }, result: true } : { result: false }));
    if (!claimed) continue;
    escalated++;
    await notifyAdmins(`Mesaj critic necitit: ${r.title}`, `Mesajul critic „${r.title}” (${CATALOG[r.event].category}) e necitit de la ${r.at}. Contactează clientul direct.\n${site.url}/admin/comunicari`);
  }
  return { checked: records.length, escalated };
}
