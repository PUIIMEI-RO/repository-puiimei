import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import pg from "pg";

/**
 * C06 / GC08-11: sesizările clientului.
 * - Clientul deschide o sesizare din pagina comenzii; Adminul răspunde public și scrie o notă internă (clientul NU o
 *   vede); soluție propusă → clientul acceptă → Adminul închide → clientul evaluează.
 * - Problema de lanț de frig semnalată la confirmarea primirii devine automat sesizare P1, iar coletele nepredate din
 *   același lot se blochează. Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const slug = `ses-${S}`;
const code = `SE-2099-${String(Date.now()).slice(-6)}`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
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
const caseRow = async (where: string, v: string) => (await db.query(`select data from documents where collection = 'support-cases' and data->>'${where}' = $1 order by data->>'openedAt'`, [v])).rows.map((r) => r.data);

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
  await client.fill("#name", "Client Sesizare");
  await client.fill("#phone", `07${String(Date.now()).slice(-8)}`);
  await client.fill("#email", `sesizare${S}@test.ro`);
  await client.check("#termsConsent");
  await client.click("button[type=submit]");
  await expect(client.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  order = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`sesizare${S}@test.ro`])).rows[0].data;
  expect(order.lotCode).toBe(code);
});
test.afterAll(async () => db?.end());

test("C06: sesizare → răspuns public + notă internă (invizibilă clientului) → soluție acceptată → închisă → evaluată", async ({ browser }) => {
  test.setTimeout(120_000);
  await client.goto(`/comanda/${order.trackingToken}`);
  await client.locator("[data-help-link]").click();
  const form = client.locator("[data-new-case]");
  await form.locator("#category").selectOption("livrare");
  await form.locator("#body").fill("Nu știu când vine livrarea, vă rog să mă sunați.");
  await form.getByRole("button", { name: "Trimite sesizarea" }).click();
  await expect(client.locator("[data-case-status]")).toHaveAttribute("data-case-status", "deschisa");
  const [c] = await caseRow("preorderId", order.id);
  expect(c).toMatchObject({ category: "livrare", priority: "P2", status: "deschisa", route: { role: "admin" } });

  const a = await admin(browser);
  await a.goto("/admin/sesizari");
  await expect(a.locator(`[data-case-row="${c.number}"]`)).toBeVisible();
  await a.goto(`/admin/sesizari/${c.id}`);
  await a.locator("textarea[name=body]").fill("NOTĂ-INTERNĂ: curierul e în concediu, reprogramăm.");
  await a.getByRole("button", { name: "Notă internă" }).click();
  await expect(a.locator("[data-admin-thread]")).toContainText("NOTĂ-INTERNĂ");
  await a.locator("textarea[name=body]").fill("Vă sunăm mâine dimineață pentru programare.");
  await a.getByRole("button", { name: "Răspunde clientului" }).click();
  await expect(a.locator("[data-admin-thread]")).toContainText("Vă sunăm mâine");
  await a.getByRole("button", { name: "În analiză" }).click();
  await expect(a.locator("[data-case-status]")).toHaveAttribute("data-case-status", "in-analiza");
  await a.locator("#note").fill("Livrarea se reprogramează joi, între 10 și 12.");
  await a.getByRole("button", { name: "Soluție propusă" }).click();
  await expect(a.locator("[data-case-status]")).toHaveAttribute("data-case-status", "solutie-propusa");

  await client.goto(`/comanda/${order.trackingToken}/sesizari/${c.id}`);
  const thread = client.locator("[data-case-thread]");
  await expect(thread).toContainText("Vă sunăm mâine dimineață");
  await expect(thread).toContainText("joi, între 10 și 12");
  expect(await client.content()).not.toContain("NOTĂ-INTERNĂ");
  await client.locator("[data-case-decision]").getByRole("button", { name: "Accept soluția" }).click();
  await expect(client.locator("[data-case-status]")).toHaveAttribute("data-case-status", "in-executie");

  await a.goto(`/admin/sesizari/${c.id}`);
  await a.locator("#note").fill("Livrat joi, confirmat telefonic.");
  await a.getByRole("button", { name: "Închisă" }).click();
  await expect(a.locator("[data-case-status]")).toHaveAttribute("data-case-status", "inchisa");
  await a.context().close();

  await client.goto(`/comanda/${order.trackingToken}/sesizari/${c.id}`);
  await client.locator("[data-case-rating] select[name=score]").selectOption("5");
  await client.locator("[data-case-rating]").getByRole("button", { name: "Trimite evaluarea" }).click();
  await expect(client.getByText("Mulțumim pentru evaluare")).toBeVisible();
  expect((await caseRow("preorderId", order.id))[0].rating.score).toBe(5);
});

test("C06 / P1: lanț de frig neconform la primire → sesizare P1 automată; coletele nepredate ale lotului se blochează", async () => {
  test.setTimeout(120_000);
  const now = new Date().toISOString();
  const mine = { id: order.id, clientToken: randomBytes(24).toString("base64url"), delivered: { at: now, temp: 3, tempPhotoId: "t", signaturePhotoId: "s" }, confirmationDeadline: new Date(Date.now() + 6 * 3600_000).toISOString() };
  const otherId = randomUUID();
  for (const p of [
    { ...mine, preorderNumber: order.number, birds: 10 },
    { id: otherId, clientToken: randomBytes(24).toString("base64url"), preorderNumber: "PM9999-OTHER", birds: 5 },
  ]) {
    await db.query(`insert into documents (collection, id, data) values ('parcels', $1, $2)`, [p.id, JSON.stringify({
      farmSlug: slug, lotCode: code, version: 1, courierToken: randomBytes(24).toString("base64url"), replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2099-12-31", weightGrams: 30000, ...p,
    })]);
  }
  await client.goto(`/confirmare/${mine.clientToken}`);
  await client.waitForLoadState("networkidle");
  await client.check("#packagingOk");
  await client.check("#appearanceOk"); // lanțul de frig NU e bifat
  for (let i = 1; i <= 4; i++) await client.locator(`input[name=photo${i}]`).setInputFiles({ name: `c${i}.png`, mimeType: "image/png", buffer: PNG });
  await client.locator("#problem").fill("Coletul era cald la primire, gheața topită.");
  await client.getByRole("button", { name: /Trimite confirmarea/ }).click();
  await client.waitForURL(/\/evaluare\//, { timeout: 30_000 });

  const p1 = (await caseRow("preorderId", order.id)).find((x) => x.source === "confirmare");
  expect(p1).toMatchObject({ category: "siguranta-alimentara", priority: "P1", route: { specialist: "medic-veterinar" } });
  expect(p1.p1.blocked).toContain(otherId);
  expect(p1.p1.alreadyDelivered).toContain(order.id);
  const other = (await db.query(`select data from documents where collection = 'parcels' and id = $1`, [otherId])).rows[0].data;
  expect(other.incidents).toEqual([expect.objectContaining({ kind: "siguranta-alimentara", status: "deschis" })]);
});
