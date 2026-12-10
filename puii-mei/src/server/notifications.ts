import "server-only";
import { sendEmail } from "./email";
import { site } from "@/lib/site";
import { adminIds, deliverInApp, farmIds } from "./inbox";
import type { ContactMessage, FarmApplication, InvestorApplication, Preorder } from "@/lib/domain";
import type { NotifyEvent } from "@/lib/notify";

/**
 * Punct unic pentru notificări (email / SMS). În prima versiune doar
 * jurnalizează evenimentele; aici se va conecta un furnizor de email
 * (ex. Resend, Postmark) sau SMS.
 */
export async function notifyNewPreorder(p: Preorder) {
  console.info(`[puii-mei] Precomandă nouă ${p.number}: ${p.birds} pui, zona ${p.zoneId}`);
  if (!p.trackingToken) return;
  const link = `${site.url}/comanda/${p.trackingToken}`;
  await sendEmail({
    to: p.customer.email,
    subject: `Precomanda ${p.number} – Puii mei`,
    text: `Mulțumim, ${p.customer.name}! Precomanda ${p.number} (${p.birds} pui) a fost înregistrată.\n\nPe pagina comenzii găsești datele pentru plata avansului: puii de o zi și furajul (direct în contul gospodăriei; se scade din prețul total), evoluția lotului și livrarea:\n${link}\n\nPăstrează acest email.`,
    html: `<p>Mulțumim, ${escapeHtml(p.customer.name)}! Precomanda <strong>${p.number}</strong> (${p.birds} pui) a fost înregistrată.</p><p>Pe pagina comenzii găsești datele pentru plata avansului: puii de o zi și furajul (direct în contul gospodăriei; se scade din prețul total), evoluția lotului și livrarea:</p><p><a href="${link}">Comanda mea</a></p><p>Păstrează acest email.</p>`,
  });
  await notifyAdmins(`Precomandă nouă ${p.number}`, `${p.customer.name}, ${p.customer.phone}: ${p.birds} pui, lot ${p.lotCode ?? "primul disponibil"}.\n${site.url}/admin`);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function notifyNewContactMessage(m: ContactMessage) {
  console.info(`[puii-mei] Mesaj nou de contact de la ${m.name}: ${m.subject}`);
  await notifyAdmins(`Mesaj nou: ${m.subject}`, `${m.name} (${m.email}${m.phone ? `, ${m.phone}` : ""}):\n\n${m.message}`);
}

export async function notifyNewFarmApplication(a: FarmApplication) {
  console.info(`[puii-mei] Solicitare parteneriat: ${a.name}, ${a.village} (${a.county}), ~${a.capacity} pui/lot`);
  await notifyAdmins(`Solicitare gospodărie: ${a.name}`, `${a.name}, ${a.village} (${a.county}), ~${a.capacity} pui/lot.\n${site.url}/admin/parteneri`);
}

export async function notifyNewInvestorApplication(a: InvestorApplication) {
  console.info(`[puii-mei] Solicitare investitor: ${a.name}${a.company ? ` (${a.company})` : ""}, interval ${a.amountRange}`);
  await notifyAdmins(`Solicitare investitor: ${a.name}`, `${a.name}${a.company ? ` (${a.company})` : ""}, interval ${a.amountRange}.\n${site.url}/admin/parteneri`);
}

/* ------------------------------------------------------------------ */
/* Evenimentele comenzii                                               */
/* ------------------------------------------------------------------ */

export type OrderEvent = "confirmata" | "alocata" | "alegere" | "plata-primita" | "livrare-programata" | "livrata" | "anulata" | "contract-modificat" | "sesizare";

/** C07: evenimentul comenzii → evenimentul canonic de notificare (catalogul din lib/notify). */
const ORDER_EVENTS: Record<OrderEvent, NotifyEvent> = {
  confirmata: "comanda-confirmata",
  alocata: "comanda-alocata",
  alegere: "comanda-alegere",
  "plata-primita": "avans-primit",
  "livrare-programata": "livrare-programata",
  livrata: "comanda-livrata",
  anulata: "comanda-anulata",
  "contract-modificat": "contract-modificat",
  sesizare: "sesizare-actualizata",
};

/**
 * Clientul, la fiecare pas al comenzii, prin dispecerul C07 (src/server/notify.ts): importantele imediat (aplicație,
 * e-mail, SMS după preferințe), informativele în aplicație + rezumatul săptămânal. Cheia evenimentului include starea și
 * detaliul, deci o acțiune repetată (dublu clic, reîncercare) nu trimite de două ori același mesaj.
 */
export async function notifyOrderEvent(p: Preorder, event: OrderEvent, extra?: string) {
  console.info(`[puii-mei] Comanda ${p.number}: ${event}`);
  const { notify } = await import("./notify");
  const stamp = event === "contract-modificat" ? `v${p.contractVersions?.length ?? 0}` : "";
  await notify({ event: ORDER_EVENTS[event], eventKey: `${p.id}:${event}:${stamp}:${extra ?? ""}`, order: p, params: { extra } }).catch((err) =>
    console.error("[puii-mei] notificarea clientului a eșuat", err),
  );
}

/** Email către gospodarii unei gospodării (conturile active legate de ea). */
export async function notifyFarm(farmSlug: string, subject: string, text: string) {
  const { userRepository } = await import("./repositories/users");
  const users = (await userRepository.byFarm(farmSlug)).filter((u) => u.role === "gospodar" && u.status === "activ");
  console.info(`[puii-mei] Gospodăria ${farmSlug}: ${subject}`);
  await Promise.all([
    farmIds(farmSlug).then((ids) => deliverInApp(ids, { title: subject, body: text })).catch((err) => console.error("[puii-mei] notificarea gospodăriei în aplicație a eșuat", err)),
    ...users.map((u) => sendEmail({ to: u.email, subject, text, html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>` })),
  ]);
}

/** Administratorii: în aplicație (mereu) și pe e-mail (ADMIN_NOTIFY_EMAIL sau ADMIN_USER), în paralel. */
export async function notifyAdmins(subject: string, text: string) {
  const to = process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_USER || "";
  await Promise.all([
    adminIds().then((ids) => deliverInApp(ids, { title: subject, body: text })).catch((err) => console.error("[puii-mei] notificarea adminilor în aplicație a eșuat", err)),
    to.includes("@") ? sendEmail({ to, subject: `[Puii mei] ${subject}`, text, html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>` }) : null,
  ]);
}
