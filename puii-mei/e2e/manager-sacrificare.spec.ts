import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * ML09 / MZ09: managerul vede calendarul sacrificărilor din teritoriu, efectivul estimat (porniți − pierderi) față de
 * comenzi, verificările premergătoare (restricție sanitară, avans) și stadiul coletelor. Lotul din altă comună nu apare.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const COMMUNE = `Abator ${T}`;
const FARM = `sacrif-${T}`;
const OTHER = `sacrif-alta-${T}`;
const LOT = `SC-${T}`;
const LOT_OTHER = `SO-${T}`;
const PW = "Parola-Sacrif-1";
const MANAGER = { id: randomUUID(), email: `manager.sacrif.${T}@test.ro` };
let db: pg.Client;

async function login(browser: Browser, email: string, to: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto(`/cont/autentificare?inapoi=${encodeURIComponent(to)}`);
  await page.fill("input[name=email]", email);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === to);
  return page;
}

const day = (n: number) => new Date(Date.now() + n * 86400_000).toISOString().slice(0, 10);

test.beforeAll(async ({ request }) => {
  await request.get("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const now = new Date().toISOString();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  const salt = randomBytes(16);
  const hash = `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
  const farm = (slug: string, commune: string) => ({ slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("farms", FARM, farm(FARM, COMMUNE));
  await put("farms", OTHER, farm(OTHER, `Altă comună ${T}`));
  await put("users", MANAGER.id, { email: MANAGER.email, name: `Manager Sacrificare ${T}`, phone: "0722 000 838", role: "manager-local", communes: [COMMUNE], status: "activ", sessionVersion: 1, passwordHash: hash, createdAt: now });
  // Lotul pornit acum 57 de zile: fereastra de sacrificare începe peste 3 zile. Două țarcuri pornite = 80 pui.
  const lot = (code: string, farmSlug: string) => ({ code, farmSlug, breed: "test", startDate: day(-57), growthDays: 60, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, closed: true, createdAt: now,
    penStarts: [1, 2].map((n) => ({ n, date: day(-57), at: now, by: "test" })) });
  await put("lots", LOT, lot(LOT, FARM));
  await put("lots", LOT_OTHER, lot(LOT_OTHER, OTHER));
  await put("growth-log", randomUUID(), { lotCode: LOT, farmSlug: FARM, date: day(-10), at: now, type: "mortalitate", count: 4, note: "pierderi", by: "test" });
  const order = (id: string, birds: number, paid: boolean) => ({ number: `PMS-${T}-${birds}`, createdAt: now, status: "alocata-lot", lotCode: LOT, birds, zoneId: "ridicare-personala",
    estimate: { birds, avgWeightKg: 2, pricePerKg: 30, estimatedKg: birds * 2, productValue: birds * 60, deliveryFee: 0, total: birds * 60 }, trackingToken: randomBytes(16).toString("hex"),
    customer: { name: "Client Sacrificare", phone: "0700000000", email: `sacrif${id}@test.ro` }, ...(paid ? { feedPayment: { status: "primita" } } : {}) });
  await put("preorders", randomUUID(), order("a", 50, true));
  await put("preorders", randomUUID(), order("b", 30, false));
  await put("vet-restrictions", randomUUID(), { kind: "perioada-asteptare", farmSlug: FARM, lotCode: LOT, reason: "tratament", imposedAt: now, imposedBy: "vet", validUntil: day(10) });
});
test.afterAll(async () => db?.end());

test("managerul vede fereastra, efectivul estimat, deficitul și verificările; lotul din altă comună lipsește", async ({ browser }) => {
  const m = await login(browser, MANAGER.email, "/cont/manager");
  await m.getByRole("link", { name: /Sacrificare/ }).first().click();
  await m.waitForURL("**/cont/manager/sacrificare");
  const lot = m.locator(`[data-plan-lot="${LOT}"]`);
  await expect(lot).toBeVisible();
  await expect(m.locator(`[data-plan-lot="${LOT_OTHER}"]`)).toHaveCount(0);
  await expect(lot.locator("[data-plan-state]")).toHaveAttribute("data-plan-state", "curand");
  await expect(lot.locator("[data-plan-losses]")).toHaveAttribute("data-plan-losses", "4");
  await expect(lot.locator("[data-plan-live-lot]")).toHaveAttribute("data-plan-live-lot", "76");
  await expect(lot.locator("[data-plan-balance]")).toHaveAttribute("data-plan-balance", "-4");
  await expect(lot).toHaveAttribute("data-ready", "nu");
  await expect(lot.locator('[data-plan-check="restrictii"]')).toHaveAttribute("data-ok", "nu");
  await expect(lot.locator('[data-plan-check="restrictii"]')).toContainText("Perioadă de așteptare");
  await expect(lot.locator('[data-plan-check="avans"]')).toContainText("1 comenzi fără avans primit");
  await expect(lot.locator('[data-plan-check="efectiv"]')).toContainText("lipsesc 4 pui");
  await expect(m.locator(`[data-plan-day="${day(3)}"]`)).toBeVisible();
});
