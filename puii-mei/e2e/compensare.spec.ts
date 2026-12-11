import { expect, test, type Browser } from "@playwright/test";
import pg from "pg";

/**
 * GC-11 (CP-GC01 P4b, ECO-MORT): acordul pentru completare se dă opțional la precomandă și rămâne pe comandă (versiunea
 * informării); contractul spune că mortalitatea nu crește prețul; Adminul vede propunerea de completare din alte loturi
 * eligibile, la același preț — doar dacă clientul a acceptat.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const slug = `comp-${S}`;
const A = `CA-2099-${String(Date.now()).slice(-6)}`;
const B = `CB-2099-${String(Date.now()).slice(-6)}`;
let db: pg.Client;

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [slug, JSON.stringify({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true })]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  const day = (d: number) => new Date(Date.now() + d * 86400_000).toISOString().slice(0, 10);
  for (const [code, start] of [[A, day(20)], [B, day(25)]]) {
    await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [code, JSON.stringify({ id: code, code, farmSlug: slug, breed: "test", startDate: start, growthDays: 60, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() })]);
  }
});
test.afterAll(async () => db?.end());

async function order(browser: Browser, consent: boolean, tag: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto(`/precomanda?pui=10`);
  await page.selectOption("#zoneId", "ridicare-personala");
  await page.fill("#name", `Client ${tag}`);
  await page.fill("#phone", `0744 ${String(Date.now()).slice(-6)}`);
  await page.fill("#email", `comp${tag}${S}@test.ro`);
  await page.check("#termsConsent");
  if (consent) await page.check("#compensationConsent");
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  const number = (await page.locator("body").innerText()).match(/PM\d{4}-[A-Z0-9]{5}/)![0];
  await page.context().close();
  return number;
}

async function admin(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare?inapoi=/admin");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin");
  return page;
}

test("GC-11: cu acord, propunerea completează din alt lot eligibil, la același preț", async ({ browser }) => {
  const number = await order(browser, true, "da");
  const row = (await db.query(`select data from documents where collection = 'preorders' and data->>'number' = $1`, [number])).rows[0].data;
  expect(row.compensationDisclosure?.version).toBeTruthy();
  expect(row.lotCode).toBe(A);
  const page = await admin(browser);
  await page.goto(`/admin/comenzi/${number}?compensare=3`);
  const box = page.locator("[data-compensation]");
  await expect(box).toContainText("acceptată de client");
  await expect(box.locator("[data-compensation-state=alocat]")).toContainText(`3 pui din lotul ${B}`);
  await page.context().close();
});

test("GC-11: fără acord, propunerea e „indisponibilă” (nimic automat)", async ({ browser }) => {
  const number = await order(browser, false, "nu");
  const page = await admin(browser);
  await page.goto(`/admin/comenzi/${number}?compensare=3`);
  await expect(page.locator("[data-compensation-state=indisponibil]")).toContainText("nu a acceptat");
  await page.context().close();
});
