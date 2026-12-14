import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { site } from "@/lib/site";
import { keyedHash, safeEqual } from "./session-token";
import { activeObligations, exportBundle, normalizePhone, type AccountRequest } from "@/lib/account-security";
import { archiveAddress, geoReview, saveAddress, validNewEmail, type AddressInput } from "@/lib/address-book";
import { pickupZoneId } from "./geo-eligibility";
import { farmRepository, lotRepository } from "./repositories/catalog";
import { newChallenge, revokeAllSessions as revokeAll, verifyChallenge } from "./auth-sessions";
import { sendEmail } from "./email";
import type { User } from "@/lib/domain";
import { store } from "./db/store";
import { notifyLog, prefsOf, recipientKey } from "./notify";
import { preorderRepository } from "./repositories/preorders";
import { userRepository } from "./repositories/users";
import { supportRepository } from "./support";
import { revokeAllSessions, sessionsOf } from "./auth-sessions";
import { verifyPassword } from "./password";
import { hitRateLimit } from "./rate-limit";

/**
 * C08 · drepturile titularului asupra datelor (GC08-18): rectificare cu istoric, export, cerere de dezactivare cu
 * verificarea obligațiilor active. Nimic nu se șterge automat: dezactivarea o procesează Adminul, contractele, actele și
 * istoricul rămân (retenția se aplică după procedura juridică validată).
 */
const REQUESTS = "account-requests";

/** Reverificare pentru acțiunile sensibile: parola contului (limită de încercări pe cont). */
export async function reverify(user: User, password: string) {
  if (!(await hitRateLimit(`reverify:${user.id}`, 5, 15 * 60)).allowed) return false;
  return verifyPassword(password, user.passwordHash);
}

async function ordersAndCases(user: User) {
  const orders = await preorderRepository.byCustomerUser(user.id);
  const cases = (await Promise.all(orders.map((o) => supportRepository.byOrder(o.id)))).flat();
  return { orders, cases };
}

export async function obligationsOf(user: User) {
  const { orders, cases } = await ordersAndCases(user);
  return activeObligations({ orders, cases });
}

export async function rectifyContact(user: User, input: { name: string; phone: string }) {
  const name = input.name.trim().replace(/\s+/g, " ");
  if (name.length < 3 || name.length > 100) throw new Error("Scrie numele complet (3–100 de caractere).");
  const phone = normalizePhone(input.phone);
  if (!phone) throw new Error("Telefonul nu e valid (ex. 0722 123 456).");
  const at = new Date().toISOString();
  const changes = [
    ...(name !== user.name ? [{ at, field: "name" as const, from: user.name, to: name }] : []),
    ...(phone !== normalizePhone(user.phone ?? "") ? [{ at, field: "phone" as const, from: user.phone, to: phone }] : []),
  ];
  if (!changes.length) return [];
  await userRepository.update(user.id, { name, phone, contactHistory: [...(user.contactHistory ?? []), ...changes] });
  return changes;
}

export const requestsOf = async (userId: string) => (await store.findBy<AccountRequest>(REQUESTS, "userId", userId)).sort((a, b) => b.at.localeCompare(a.at));
export const openRequests = async () => (await store.findBy<AccountRequest>(REQUESTS, "status", ["in-asteptare", "de-procesat"])).sort((a, b) => a.at.localeCompare(b.at));

/** Cererea de dezactivare din cont: o singură cerere deschisă; cu obligații active rămâne „în așteptare”. */
export async function requestDeactivation(user: User, reason?: string): Promise<AccountRequest> {
  const open = (await requestsOf(user.id)).find((r) => r.status === "in-asteptare" || r.status === "de-procesat");
  const obligations = await obligationsOf(user);
  const status = obligations.length ? "in-asteptare" : "de-procesat";
  if (open) {
    await store.update<AccountRequest>(REQUESTS, open.id, { obligations, status });
    return { ...open, obligations, status };
  }
  return store.append<AccountRequest>(REQUESTS, { id: randomUUID(), userId: user.id, kind: "dezactivare", at: new Date().toISOString(), status, obligations, ...(reason ? { reason: reason.slice(0, 500) } : {}) });
}

/**
 * Adminul procesează cererea: obligațiile se verifică din nou acum. Fără obligații → contul se dezactivează (nu se
 * șterge), toate sesiunile se închid. Cu obligații → rămâne în așteptare.
 */
export async function processDeactivation(requestId: string, admin: User, decision: "dezactiveaza" | "respinge", note?: string) {
  const r = await store.get<AccountRequest>(REQUESTS, requestId);
  if (!r || (r.status !== "in-asteptare" && r.status !== "de-procesat")) throw new Error("Cererea nu mai e deschisă.");
  const user = await userRepository.byId(r.userId);
  if (!user) throw new Error("Contul nu există.");
  const at = new Date().toISOString();
  if (decision === "respinge") {
    await store.update<AccountRequest>(REQUESTS, r.id, { status: "respinsa", processedAt: at, processedBy: admin.id, note: note?.slice(0, 500) });
    return { status: "respinsa" as const, obligations: [] };
  }
  const obligations = await obligationsOf(user);
  if (obligations.length) {
    await store.update<AccountRequest>(REQUESTS, r.id, { status: "in-asteptare", obligations });
    return { status: "in-asteptare" as const, obligations };
  }
  await userRepository.update(user.id, { status: "dezactivat", sessionVersion: user.sessionVersion + 1 });
  await revokeAllSessions(user.id, "cont dezactivat la cererea titularului");
  await store.update<AccountRequest>(REQUESTS, r.id, { status: "procesata", processedAt: at, processedBy: admin.id, obligations: [], note: note?.slice(0, 500) });
  return { status: "procesata" as const, obligations: [] };
}

/** Exportul datelor proprii (JSON), fără secrete și fără datele altor persoane. */
export async function exportFor(user: User) {
  const { orders, cases } = await ordersAndCases(user);
  const ownOrders = orders.map((o) => ({ numar: o.number, creata: o.createdAt, stare: o.status, pui: o.birds, lot: o.lotCode ?? null, zona: o.zoneId, estimare: o.estimate, client: o.customer }));
  const prefs = orders[0] ? await prefsOf(recipientKey(orders[0])) : null;
  const comms = (await Promise.all(orders.map((o) => notifyLog.byOrder(o.id)))).flat().map((r) => ({ la: r.at, titlu: r.title, categorie: r.category, canale: r.channels.map((c) => c.channel) }));
  return exportBundle({
    user,
    orders: ownOrders,
    prefs: prefs ? { ...prefs, comunicari: comms } : null,
    sessions: await sessionsOf(user.id),
    cases: cases.map((c) => ({ numar: c.number, deschisa: c.openedAt, categorie: c.category, stare: c.status })),
    requests: await requestsOf(user.id),
    at: new Date().toISOString(),
  });
}

/* ------------------------------------------------------------------ */
/* Agenda de adrese (versionată) și reevaluarea GEO-80                  */
/* ------------------------------------------------------------------ */

export async function saveAddressFor(user: User, id: string | null, input: AddressInput, makeDefault: boolean) {
  const fresh = (await userRepository.byId(user.id)) ?? user;
  const book = saveAddress(fresh.addresses ?? [], id || randomUUID(), input, new Date().toISOString(), makeDefault);
  await userRepository.update(user.id, { addresses: book });
  return book;
}

export async function archiveAddressFor(user: User, id: string) {
  const fresh = (await userRepository.byId(user.id)) ?? user;
  const book = archiveAddress(fresh.addresses ?? [], id, new Date().toISOString());
  await userRepository.update(user.id, { addresses: book });
  return book;
}

/** Reevaluarea fiecărei adrese active față de gospodăriile comenzilor în curs (informativ; comenzile nu se mută). */
export async function addressReviews(user: User) {
  const { orders } = await ordersAndCases(user);
  const active = orders.filter((o) => o.status !== "livrata" && o.status !== "anulata" && o.lotCode);
  const targets: import("@/lib/address-book").ActiveOrderGeo[] = [];
  for (const o of active) {
    const lot = await lotRepository.byCode(o.lotCode!, { all: true });
    const farm = lot ? await farmRepository.bySlug(lot.farmSlug, { includeInactive: true }) : null;
    targets.push({ number: o.number, pickup: o.zoneId === pickupZoneId, farmName: farm?.name ?? "gospodăria comenzii", farm: farm?.coordinates ?? null });
  }
  return new Map((user.addresses ?? []).filter((a) => !a.archivedAt).map((a) => [a.id, geoReview(a, targets)]));
}

/* ------------------------------------------------------------------ */
/* Schimbarea e-mailului: cod pe adresa veche, link pe adresa nouă      */
/* ------------------------------------------------------------------ */

/** Linkul de activare de pe adresa nouă e valabil 24 de ore și se folosește o singură dată. */
export const EMAIL_LINK_HOURS = 24;

/**
 * Pasul 1 (decizia fondatorului, 13.12.2026): din cont, cu parola, clientul scrie adresa nouă; codul pleacă pe adresa
 * VECHE (dovada că titularul contului cere schimbarea). Contul continuă pe adresa veche până la activare.
 */
export async function startEmailChange(user: User, raw: string) {
  const email = validNewEmail(user.email, raw);
  const other = await userRepository.byEmail(email);
  if (other && other.id !== user.id) throw new Error("Adresa e folosită de alt cont.");
  const { id, code } = await newChallenge(user.id);
  await sendEmail({
    to: user.email,
    subject: "Codul pentru schimbarea e-mailului contului Puii mei",
    text: `Ai cerut schimbarea e-mailului contului pe ${email}. Codul este ${code}, valabil 10 minute. Dacă nu ai cerut tu, nu da codul nimănui și schimbă-ți parola.`,
    html: `<p>Ai cerut schimbarea e-mailului contului pe <strong>${email}</strong>.</p><p>Codul este <strong>${code}</strong>, valabil 10 minute.</p><p>Dacă nu ai cerut tu, nu da codul nimănui și schimbă-ți parola.</p>`,
  });
  await userRepository.update(user.id, { pendingEmail: { email, challengeId: id, at: new Date().toISOString(), stage: "cod" } });
  return email;
}

/** Pasul 2: codul de pe adresa veche e corect → pe adresa nouă pleacă linkul de activare (se păstrează doar amprenta). */
export async function confirmOldEmailCode(user: User, code: string) {
  const fresh = (await userRepository.byId(user.id)) ?? user;
  const pending = fresh.pendingEmail;
  if (!pending || (pending.stage ?? "cod") !== "cod") throw new Error("Nu există o schimbare de e-mail care să aștepte codul.");
  const r = await verifyChallenge(pending.challengeId, code.replace(/\s/g, ""));
  if (!r.ok) throw new Error(r.error);
  if (r.userId !== user.id) throw new Error("Codul nu e pentru acest cont.");
  const secret = randomBytes(24).toString("base64url");
  const linkExpiresAt = new Date(Date.now() + EMAIL_LINK_HOURS * 3600_000).toISOString();
  await userRepository.update(user.id, { pendingEmail: { ...pending, stage: "link", linkHash: keyedHash("email-link", `${user.id}:${secret}`), linkExpiresAt } });
  const link = `${site.url}/cont/email-nou?t=${encodeURIComponent(`${user.id}.${secret}`)}`;
  await sendEmail({
    to: pending.email,
    subject: "Activează adresa nouă de e-mail pentru contul Puii mei",
    text: `Deschide linkul ca să activezi această adresă pentru contul tău Puii mei: ${link}\nLinkul e valabil ${EMAIL_LINK_HOURS} de ore. Dacă nu ai cerut tu, ignoră mesajul.`,
    html: `<p>Apasă pe link ca să activezi această adresă pentru contul tău Puii mei:</p><p><a href="${link}">Activează adresa nouă</a></p><p>Linkul e valabil ${EMAIL_LINK_HOURS} de ore. Dacă nu ai cerut tu, ignoră mesajul.</p>`,
  });
  return pending.email;
}

/** Contul și schimbarea în curs pentru un link de activare; `null` dacă linkul nu (mai) e valid. */
export async function emailLinkTarget(token: string) {
  const dot = token.indexOf(".");
  if (dot < 1) return null;
  const userId = token.slice(0, dot);
  const secret = token.slice(dot + 1);
  const user = await userRepository.byId(userId);
  const p = user?.pendingEmail;
  if (!user || !p || p.stage !== "link" || !p.linkHash || !p.linkExpiresAt) return null;
  if (Date.now() >= Date.parse(p.linkExpiresAt)) return null;
  if (!safeEqual(keyedHash("email-link", `${userId}:${secret}`), p.linkHash)) return null;
  return { user, email: p.email };
}

/**
 * Pasul 3: linkul de pe adresa nouă activează adresa (cu istoric). Toate sesiunile se închid (cu excepția celei din
 * care s-a deschis linkul, dacă e a aceluiași cont). Adresa veche primește o alertă de securitate.
 */
export async function activateNewEmail(token: string, keepSession?: string) {
  const target = await emailLinkTarget(token);
  if (!target) throw new Error("Linkul nu mai este valid. Cere din nou schimbarea din contul tău.");
  const { user: fresh, email } = target;
  const other = await userRepository.byEmail(email);
  if (other && other.id !== fresh.id) throw new Error("Adresa e folosită de alt cont.");
  const at = new Date().toISOString();
  await userRepository.update(fresh.id, {
    email,
    pendingEmail: undefined,
    contactHistory: [...(fresh.contactHistory ?? []), { at, field: "email", from: fresh.email, to: email }],
  });
  await revokeAll(fresh.id, "e-mail schimbat", keepSession);
  await sendEmail({
    to: fresh.email,
    subject: "E-mailul contului tău Puii mei a fost schimbat",
    text: `Adresa de e-mail a contului tău a fost schimbată. Dacă nu ai fost tu, scrie-ne imediat.`,
    html: `<p>Adresa de e-mail a contului tău a fost schimbată. Dacă nu ai fost tu, scrie-ne imediat.</p>`,
  }).catch(() => undefined);
  return { userId: fresh.id, email };
}

export async function cancelEmailChange(user: User) {
  await userRepository.update(user.id, { pendingEmail: undefined });
}
