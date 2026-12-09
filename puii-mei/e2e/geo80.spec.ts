import { expect, test, type Browser, type Page } from "@playwright/test";
import pg from "pg";
import { destinationPoint } from "../src/lib/geo-eligibility.ts";

/**
 * GC-09 (CP-GC01 P1, GEO-80): precomanda cu livrare se alocă automat doar la o gospodărie aflată la cel mult 80 km
 * în linie dreaptă (geodezic) de pinul clientului; peste limită nu se alocă, iar decizia rămâne pe comandă.
 * Alocarea manuală din Admin e refuzată la fel. Ridicarea personală nu e afectată.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
// Banat (departe de gospodăriile demo din Suceava), ca singura gospodărie candidată să fie cea de test.
const FARM = { lat: 45.7489, lng: 21.2087 };
const slug = `geo-farm-${S}`;
const code = `GE-2099-${String(Date.now()).slice(-6)}`;
let db: pg.Client;
let zoneId = "";

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [slug, JSON.stringify({ id: slug, slug, name: `Gospodăria GEO ${S}`, owner: "Test", village: "Timișoara", county: "Timiș", commune: "Timișoara", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true, coordinates: FARM })]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  const start = new Date(Date.now() + 30 * 86400_000).toISOString().slice(0, 10);
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [code, JSON.stringify({ id: code, code, farmSlug: slug, breed: "test", startDate: start, growthDays: 60, totalBirds: 200, reservedBirds: 0, feed: "test", processor: "test", pens: 5, createdAt: new Date().toISOString() })]);
});
test.afterAll(async () => db?.end());

async function order(browser: Browser, km: number): Promise<string> {
  const page: Page = await (await browser.newContext()).newPage();
  const pin = destinationPoint(FARM, 120, km);
  await page.goto("/precomanda?pui=5");
  const options = await page.locator("#zoneId option").evaluateAll((els) => els.map((e) => (e as HTMLOptionElement).value));
  zoneId = options.find((v) => v && v !== "ridicare-personala" && v !== "alta-zona") ?? "";
  test.skip(!zoneId, "nicio zonă de livrare activă");
  await page.selectOption("#zoneId", zoneId);
  await page.fill("#name", `Client GEO ${km}`);
  await page.fill("#phone", `0733 ${String(Date.now()).slice(-6)}`);
  await page.fill("#email", `geo${km}${S}@test.ro`);
  await page.fill("#address", "Strada Test 1");
  await page.check("#termsConsent");
  await page.locator("input[type=number]").first().fill("5");
  await page.evaluate(({ lat, lng }) => {
    (document.querySelector("input[name=lat]") as HTMLInputElement).value = String(lat);
    (document.querySelector("input[name=lng]") as HTMLInputElement).value = String(lng);
  }, pin);
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  const number = (await page.locator("body").innerText()).match(/PM\d{4}-[A-Z0-9]{5}/)![0];
  await page.context().close();
  return number;
}

const row = async (number: string) =>
  (await db.query<{ data: { lotCode: string | null; geo?: { status: string; distanceKm: number | null; policy: string } } }>(`select data from documents where collection = 'preorders' and data->>'number' = $1`, [number])).rows[0].data;

test("GC-09: la 70 km geodezic comanda cu livrare se alocă și păstrează decizia GEO-80", async ({ browser }) => {
  const d = await row(await order(browser, 70));
  expect(d.lotCode).toBe(code);
  expect(d.geo?.status).toBe("eligibil");
  expect(Math.abs((d.geo?.distanceKm ?? 0) - 70)).toBeLessThan(0.01);
  expect(d.geo?.policy).toMatch(/^GEO-80@/);
});

test("GC-09: la 95 km nu se alocă (peste limită), iar Adminul nu o poate aloca manual", async ({ browser }) => {
  const number = await order(browser, 95);
  const d = await row(number);
  expect(d.lotCode).toBeNull();
  expect(d.geo?.status).toBe("peste-limita");

  const admin = await (await browser.newContext()).newPage();
  await admin.goto("/cont/autentificare?inapoi=/admin");
  await admin.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await admin.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await admin.click("button[type=submit]");
  await admin.waitForURL((u) => u.pathname === "/admin");
  await admin.goto(`/admin/comenzi/${number}`);
  await expect(admin.locator("[data-geo=peste-limita]")).toBeVisible();
  await admin.goto(`/admin?cauta=${number}`);
  const form = admin.locator(`tr#comanda-${number} form`, { has: admin.locator("select[name=lotCode]") });
  await form.locator("select[name=lotCode]").selectOption(code);
  await form.getByRole("button", { name: "Alocă lotul" }).click();
  await admin.waitForLoadState("networkidle");
  expect((await row(number)).lotCode).toBeNull();
  await admin.context().close();
});
