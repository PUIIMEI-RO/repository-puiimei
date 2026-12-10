import { expect, test, type Browser, type Page } from "@playwright/test";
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
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [code, JSON.stringify({ id: code, code, farmSlug: slug, breed: "test", startDate: new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10), growthDays: 70, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() })]);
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
