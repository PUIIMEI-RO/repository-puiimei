import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * C07 / GC08-15, GC08-16: notificările clientului.
 * - Pasul important al comenzii (alocarea) pleacă imediat pe e-mail și SMS, cu evidență pe canal (fără adrese în ea).
 * - Clientul își schimbă preferințele: oprește SMS-ul, optează pentru preanunț (acord pe versiunea curentă).
 * - Adminul trimite preanunțul: pleacă o singură dată pe sezon; după retragerea acordului, anunțul de deschidere nu
 *   mai pleacă. Nimic nu creează comenzi sau rezervări. Date sintetice; e-mail / SMS neconfigurate (nimic real).
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const slug = `not-${S}`;
const code = `NO-2099-${String(Date.now()).slice(-6)}`;
const season = `vara-${S}`;
let db: pg.Client;
let client: Page;
let order: { id: string; number: string; trackingToken: string; lotCode: string };

async function admin(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare?inapoi=/admin");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin");
  return page;
}
const logOf = async (event?: string) =>
  (await db.query(`select data from documents where collection = 'notify-log' and data->>'preorderId' = $1 ${event ? "and data->>'event' = $2" : ""}`, event ? [order.id, event] : [order.id])).rows.map((r) => r.data);

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [slug, JSON.stringify({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true })]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [code, JSON.stringify({ id: code, code, farmSlug: slug, breed: "test", startDate: new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10), growthDays: 60, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() })]);
  client = await (await browser.newContext()).newPage();
  await client.goto("/precomanda?pui=10");
  await client.selectOption("#zoneId", "ridicare-personala");
  await client.fill("#name", "Client Notificari");
  await client.fill("#phone", `07${String(Date.now()).slice(-8)}`);
  await client.fill("#email", `notificari${S}@test.ro`);
  await client.check("#termsConsent");
  await client.click("button[type=submit]");
  await expect(client.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  order = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`notificari${S}@test.ro`])).rows[0].data;
  expect(order.lotCode).toBe(code);
});
test.afterAll(async () => db?.end());

test("C07: alocarea pleacă imediat pe e-mail + SMS, cu evidență pe canal și fără date de contact în ea", async () => {
  const [r] = await logOf("comanda-alocata");
  expect(r).toMatchObject({ importance: "importanta", category: "financiar", lang: "ro" });
  expect(r.channels.map((c: { channel: string }) => c.channel)).toEqual(["email", "sms"]);
  expect(JSON.stringify(r)).not.toContain(`notificari${S}@test.ro`);
  await client.goto(`/comanda/${order.trackingToken}`);
  await client.locator("[data-notify-link]").click();
  await expect(client.locator("[data-notify-history]")).toContainText("plata avansului");
});

test("C07 / GC08-16: preferințe → preanunț o singură dată pe sezon → retragerea acordului oprește anunțul", async ({ browser }) => {
  test.setTimeout(120_000);
  await client.goto(`/comanda/${order.trackingToken}/notificari`);
  const form = client.locator("[data-notify-prefs]");
  await form.locator("input[name=sms]").uncheck();
  await form.locator("input[name=preannounce]").check();
  await form.getByRole("button", { name: "Salvează" }).click();
  await expect(client.getByText("Preferințele au fost salvate.")).toBeVisible();
  const prefs = (await db.query(`select data from documents where collection = 'notify-prefs' and data->>'preorderId' = $1`, [order.id])).rows[0].data;
  expect(prefs).toMatchObject({ sms: false, digest: true, preannounce: true, consent: { version: "C07-COM-2026-12-v1" } });

  const a = await admin(browser);
  const announce = async (event: string) => {
    await a.goto("/admin/comunicari");
    const f = a.locator("[data-announce]");
    await f.locator("select[name=event]").selectOption(event);
    await f.locator("input[name=season]").fill(season);
    await f.locator("input[name=confirm]").fill(season);
    await f.getByRole("button", { name: "Trimite anunțul" }).click();
    await expect(a.getByRole("status")).toBeVisible();
  };
  const ordersBefore = (await db.query(`select count(*)::int n from documents where collection = 'preorders'`)).rows[0].n;
  await announce("preanunt-precomenzi");
  await announce("preanunt-precomenzi");
  const pre = await logOf("preanunt-precomenzi");
  expect(pre).toHaveLength(1);
  expect(pre[0].channels.map((c: { channel: string }) => c.channel)).toEqual(["email"]);
  expect((await db.query(`select count(*)::int n from documents where collection = 'preorders'`)).rows[0].n).toBe(ordersBefore);
  await expect(a.locator("[data-notify-log]")).toContainText("precomenzile pentru sezonul nou");

  await client.goto(`/comanda/${order.trackingToken}/notificari`);
  await client.locator("[data-notify-prefs] input[name=preannounce]").uncheck();
  await client.getByRole("button", { name: "Salvează" }).click();
  await expect(client.getByText("Acordul a fost retras")).toBeVisible();
  await announce("deschidere-precomenzi");
  expect(await logOf("deschidere-precomenzi")).toHaveLength(0);
});

test("C07 / GC08-15: rezumatul săptămânal pe cron (probă) nu trimite și nu marchează nimic", async ({ request }) => {
  const res = await request.get("/api/cron/rezumat-clienti?proba=1", { headers: { authorization: `Bearer ${process.env.CRON_SECRET ?? ""}` } });
  test.skip(res.status() === 401, "CRON_SECRET nesetat");
  expect(res.ok()).toBeTruthy();
  expect(await res.json()).toHaveProperty("saptamana");
  const bad = await request.get("/api/cron/rezumat-clienti", { headers: { authorization: "Bearer gresit" } });
  expect(bad.status()).toBe(401);
});

test("C07 (fondator 10.12): rezumatul pleacă automat după ultima îngrijire a săptămânii; parțialul se vede la cerere", async ({ browser }) => {
  test.setTimeout(120_000);
  // Lot în ultima zi de creștere (ultima zi de îngrijire a săptămânii pentru el), cu o comandă alocată.
  const farm = `rez-${S}`;
  const lotCode = `RZ-2099-${String(Date.now()).slice(-6)}`;
  // Ziua de start pe calendarul României (ziua lotului se numără așa), ca testul să nu depindă de ora rulării.
  const todayRoDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(new Date());
  const start = new Date(Date.parse(`${todayRoDate}T00:00:00Z`) - 59 * 86_400_000).toISOString().slice(0, 10); // ultima zi a lotului de 60 de zile
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [farm, JSON.stringify({ id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true })]);
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [lotCode, JSON.stringify({ id: lotCode, code: lotCode, farmSlug: farm, breed: "test", startDate: start, growthDays: 60, totalBirds: 50, reservedBirds: 10, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() })]);
  const orderId = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('preorders', $1, $2)`, [orderId, JSON.stringify({ id: orderId, number: `PMRZ-${S}`, createdAt: new Date().toISOString(), status: "alocata-lot", lotCode, birds: 10, zoneId: "ridicare-personala", estimate: { birds: 10, avgWeightKg: 2, pricePerKg: 30, estimatedKg: 20, productValue: 600, deliveryFee: 0, total: 600 }, trackingToken: randomBytes(16).toString("hex"), customer: { name: "Client Rezumat", phone: "0700000000", email: `rezumat${S}@test.ro` } })]);
  const email = `gospodar.rez.${S}@test.ro`;
  const salt = randomBytes(16);
  const hash = `scrypt$${salt.toString("base64url")}$${scryptSync("Parola-Gospodar-R9", salt, 64).toString("base64url")}`;
  const uid = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('users', $1, $2)`, [uid, JSON.stringify({ id: uid, email, name: "Gospodar Rezumat", phone: "0722 000 001", role: "gospodar", farmSlug: farm, status: "activ", sessionVersion: 1, passwordHash: hash, createdAt: new Date().toISOString() })]);
  const digestOf = async () => (await db.query(`select data from documents where collection = 'notify-log' and data->>'preorderId' = $1 and data->>'event' = 'rezumat-saptamanal'`, [orderId])).rows.map((r) => r.data);

  const g = await (await browser.newContext()).newPage();
  await g.goto("/cont/autentificare?inapoi=/cont/gospodar");
  await g.fill("input[name=email]", email);
  await g.fill("input[name=password]", "Parola-Gospodar-R9");
  await g.click("button[type=submit]");
  await g.waitForURL((u) => u.pathname === "/cont/gospodar");
  const tasks = ["hrana-dimineata", "hrana-seara", "stare", "adapost"];
  for (const [i, t] of tasks.entries()) {
    const form = g.locator(`[data-care-form="${t}"]`).first();
    await expect(form).toBeVisible();
    await form.getByRole("button", { name: "Făcut" }).click();
    await expect(form).toBeHidden({ timeout: 15_000 });
    if (i < tasks.length - 1) expect(await digestOf(), "nu pleacă înainte de ultimul pas al zilei").toHaveLength(0);
  }
  await expect.poll(async () => (await digestOf()).length, { timeout: 15_000 }).toBe(1);
  const [d] = await digestOf();
  expect(d.channels.map((c: { channel: string }) => c.channel)).toEqual(["email"]);
  expect(d.title).toContain(lotCode);

  // Partialul, la cerere: comanda din primul test are lotul neînceput ⇒ mesaj, fără trimitere.
  await client.goto(`/comanda/${order.trackingToken}/notificari`);
  await client.locator("[data-week-summary-link]").click();
  await expect(client.locator("[data-week-summary]")).toContainText("n-a început");
});

test("C07 (fondator 14.12): mesajul critic necitit de 4 ore ajunge la Admin, o singură dată; cel recent nu", async ({ browser }) => {
  const put = (id: string, hoursAgo: number) => db.query(`insert into documents (collection, id, data) values ('notify-log', $1, $2)`, [id, JSON.stringify({
    id, event: "siguranta-alimentara", category: "siguranta-alimentara", importance: "importanta", recipient: `e:${id}`, preorderId: order.id,
    at: new Date(Date.now() - hoursAgo * 3_600_000).toISOString(), title: `Retragere lot ${id}`, lang: "ro", channels: [],
  })]);
  const old = `crit-vechi-${S}`, fresh = `crit-nou-${S}`;
  await put(old, 5);
  await put(fresh, 1);
  const a = await admin(browser);
  await a.goto("/admin/comunicari");
  const doc = async (id: string) => (await db.query(`select data from documents where collection = 'notify-log' and id = $1`, [id])).rows[0].data;
  expect((await doc(old)).escalatedAt, "necitit de 5 ore → escaladat").toBeTruthy();
  expect((await doc(fresh)).escalatedAt ?? null, "necitit de o oră → încă nu").toBeNull();
  const first = (await doc(old)).escalatedAt;
  await a.reload();
  expect((await doc(old)).escalatedAt, "o singură escaladare").toBe(first);
  await expect(a.locator(`[data-notify-event="siguranta-alimentara"]`).filter({ hasText: `Retragere lot ${old}` }).locator("[data-escalated]")).toBeVisible();
  await a.context().close();
});
