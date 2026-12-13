import { expect, test } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Pasul 7 (AD15 + AD18): analizele din date reale (filtre, comparație, raport CSV) și pregătirea operațională
 * (criterii din dovezile ICA; o condiție critică neverificată blochează; intervenții prioritare).
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const COUNTY = "Vaslui";
const X = `analiza-x-${T}`;
const Y = `analiza-y-${T}`;
const LOT = `AN-2099-${T}`;
let db: pg.Client;
const day = (d: number) => new Date(Date.now() + d * 86400_000).toISOString().slice(0, 10);

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  // Gospodăriile altor rulări (același județ) nu trebuie să încurce cifrele.
  await db.query(`update documents set data = data || '{"county": "Vaslui-vechi"}' where collection = 'farms' and data->>'county' = $1`, [COUNTY]);
  const now = new Date().toISOString();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  const farm = (slug: string, extra: object) => put("farms", slug, { slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: COUNTY, commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "RO-VET-1", active: true, ...extra });
  await farm(X, {});
  await farm(Y, { coordinates: { lat: 46.64, lng: 27.73 }, coordinatesSource: { kind: "dxf", version: 1, at: now, by: "test" } });
  await put("lots", LOT, { code: LOT, farmSlug: X, breed: "test", startDate: day(-10), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, closed: true, createdAt: now });
  const parcelId = randomUUID();
  await put("parcels", parcelId, { preorderNumber: `PM-${T}`, farmSlug: X, lotCode: LOT, birds: 2, version: 1, clientToken: randomUUID(), courierToken: randomUUID(), replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2026-12-31", weightGrams: 7400 });
  await put("settlements", parcelId, { lotCode: LOT, farmSlug: X, preorderNumber: `PM-${T}`, season: "iarna", deliveredGrams: 7400, priceBaniPerKg: 3000, tariffVersion: "test", grossBani: 22200, parts: [{ role: "companie", baniPerKg: 300, bani: 2220 }], repayment: { principalBani: 0, remunerationBani: 0 }, availableBani: 19980, at: now, by: "test" });
  await put("farm-incidents", randomUUID(), { number: `INC-T-${T}`, farmSlug: X, category: "furaje", severity: "minora", title: "Test", description: "Test analize", occurredOn: day(0), reportedAt: now, reportedBy: "test", reporterRole: "admin", status: "raportat", measures: [], restrictionIds: [], history: [] });
  // Y: toate condițiile îndeplinite. X: spațiul de depozitare declarat, dar neverificat (critic → blocată).
  for (const slug of [X, Y]) {
    const salt = randomBytes(16);
    const uid = randomUUID();
    await put("users", uid, { email: `gospodar.${slug}@test.ro`, name: `Gospodar ${slug}`, phone: "0722 000 812", role: "gospodar", farmSlug: slug, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync("Parola-An-1", salt, 64).toString("base64url")}`, createdAt: now });
    await put("farm-fiscal", slug, { legalName: `Gospodăria ${slug} II`, cui: "RO18547290", address: "Sat Test 1" });
    await put("farm-payments", slug, { holder: `Gospodăria ${slug}`, iban: "RO49AAAA1B31007593840000", bank: "Test", feedPricePerKg: 3, updatedAt: now, updatedBy: "test" });
    await put("farm-land", slug, { declaredM2: 500, declaredAt: now, declaredBy: "test", verifiedM2: 500, verifiedAt: now, verifiedBy: "test" });
  }
  await put("feed-storage", X, { farmSlug: X, declaredKg: 400, shared: false });
  await put("feed-storage", Y, { farmSlug: Y, declaredKg: 400, shared: false, verifiedKg: 400, verifiedAt: now, verifiedBy: "test" });
});
test.afterAll(async () => db?.end());

test("analize și pregătire, din date reale", async ({ page }) => {
  await page.goto(`/cont/autentificare?inapoi=${encodeURIComponent("/admin/analize")}`);
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin/analize");

  // Filtrul pe județ: doar cele două gospodării ale testului.
  await page.locator("[data-analytics-filter] select[name=judet]").selectOption(COUNTY);
  await page.locator("[data-analytics-filter]").getByRole("button", { name: "Aplică" }).click();
  await expect(page).toHaveURL(/judet=Vaslui/);
  const v = (k: string) => page.locator(`[data-indicator="${k}"] [data-value]`);
  await expect(v("gospodarii")).toHaveText("2 / 2");
  await expect(v("pui")).toHaveText("40 (1)");
  await expect(v("livrat")).toHaveText("7,4 kg");
  await expect(v("companie")).toHaveText("22,20 lei");
  await expect(v("incidente")).toHaveText("1 · 1");
  await expect(page.locator(`[data-breakdown="${COUNTY}"]`)).toBeVisible();

  // Perioada fără livrări: kg 0, loturile rămân (starea de azi).
  await page.goto(`/admin/analize?judet=${COUNTY}&de=2020-01-01&pana=2020-12-31`);
  await expect(v("livrat")).toHaveText("0 kg");
  await expect(v("pui")).toHaveText("40 (1)");

  // Raportul CSV, pe gospodării, cu aceleași filtre.
  const res = await page.request.get(`/admin/analize/raport?judet=${COUNTY}&pe=gospodarie`);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("text/csv");
  const csv = await res.text();
  expect(csv).toContain(`Gospodăria ${X};1;40;0;0;0;7,4;222,00;22,20;0,00;1`);
  expect(csv).toContain(`Gospodăria ${Y};0;0;`);

  // Pregătirea: Y pregătită; X blocată de spațiul neverificat (critic), oricât de mare e procentul.
  await page.goto(`/admin/pregatire?judet=${COUNTY}`);
  await expect(page.locator(`[data-readiness-farm="${Y}"]`)).toHaveAttribute("data-status", "pregatita");
  const x = page.locator(`[data-readiness-farm="${X}"]`);
  await expect(x).toHaveAttribute("data-status", "blocata");
  // 9 / 11: lipsesc spațiul verificat (critic) și poziția exactă (necritic).
  await expect(x).toHaveAttribute("data-percent", "82");
  await x.locator("summary").click();
  await expect(x.locator('[data-criterion="PR-07"]')).toHaveAttribute("data-state", "neverificat");
  await expect(page.locator('[data-priority-criterion="PR-07"]')).toContainText(`Gospodăria ${X}`);
  await expect(page.locator('[data-count="blocata"]')).toContainText("1");
  await page.locator('[data-count="pregatita"]').click();
  await expect(page.locator("[data-readiness-farm]")).toHaveCount(1);
});
