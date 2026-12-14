import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * G05 (fondator, 09.12.2026): traseul simulat al țarcului.
 * - Cele 14 amplasamente se simulează în conturul măsurat (plan aprobat); Managerul le vede pe plan.
 * - Mutarea confirmată în jurnal duce țarcul pe URMĂTOAREA poziție (prima mutare → 2), nu pe poziția din calendar.
 * - Ziua notată „rămâne la interior (vremea)” ține locul mutării și nu avansează circuitul (fondator, 13.12.2026).
 * - După 14 mutări circuitul e închis; Managerul confirmă „traseu verificat în teren”.
 * Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Traseu-1";
const commune = `ComunaTraseu${S}`;
const farm = `traseu-${S}`;
const lot = `TR${S.toUpperCase()}-VARA`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
let db: pg.Client;

const hash = () => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
};
const put = (c: string, data: { id: string } & Record<string, unknown>) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, data.id, JSON.stringify(data)]);
const rect = (x: number, y: number, w: number, h: number) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

async function login(browser: Browser, username: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", username);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"));
  return page;
}

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await put("farms", { id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: commune, county: "Suceava", commune, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  const at = new Date().toISOString();
  // Plan aprobat (coordonate Stereo70 sintetice, metri): parcela și două zone de țarc de 24 × 7 m.
  const m = {
    crs: "EPSG:3844", transform: "test", sourceSha256: "0".repeat(64), version: 1, fileId: "f", fileName: "plan.dxf", submittedBy: "test", submittedAt: at, status: "aprobata", decidedBy: "admin", decidedAt: at,
    parcel: { role: "parcela", index: 0, layer: "PARCELA", areaM2: 2400, points: rect(600000, 700000, 60, 40) },
    pens: [1, 2].map((i) => ({ role: "tarc", index: i, layer: "TARC", areaM2: 168, points: rect(600005, 700005 + (i - 1) * 15, 24, 7) })),
    parcelAreaM2: 2400, pensAreaM2: 336, centroid: { lat: 47.6, lng: 26.2 }, warnings: [],
  };
  await put("farm-land", { id: farm, measurements: [m] });
  const older = new Date(Date.now() - 24 * 86400_000).toISOString().slice(0, 10);
  await put("lots", { id: lot, code: lot, farmSlug: farm, season: "vara", breed: "test", startDate: older, growthDays: 60, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, penStarts: [1, 2].map((n) => ({ n, date: older, at, by: "test" })), createdAt: at });
  const user = (username: string, role: string, extra: Record<string, unknown>) =>
    put("users", { id: randomUUID(), email: `${username}@test.ro`, username, name: username, phone: "0700 000 556", role, status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: at, ...extra });
  await user(`gtr${S}`, "gospodar", { farmSlug: farm });
  await user(`mtr${S}`, "manager-local", { communes: [commune] });
});
test.afterAll(async () => db?.end());

test("G05: prima mutare confirmată duce țarcul pe poziția 2 (următoarea), nu pe cea din calendar", async ({ browser }) => {
  const page = await login(browser, `gtr${S}`);
  await page.goto("/cont/gospodar/jurnal");
  const pen1 = page.locator(`[data-journal-lot="${lot}"] [data-journal-pen="1"]`);
  await expect(pen1).toContainText("poziția 2 din circuitul de 14");
  await pen1.locator("input[name=photo]").setInputFiles({ name: "tarc.png", mimeType: "image/png", buffer: PNG });
  await pen1.getByRole("button", { name: "Am mutat țarcul" }).click();
  await expect(pen1.getByRole("status")).toContainText("notată azi");
  const moved = (await db.query(`select data from documents where collection = 'growth-log' and data->>'lotCode' = $1 and data->>'type' = 'mutare' and data->>'pen' = '1'`, [lot])).rows;
  expect(moved).toHaveLength(1);
  expect(moved[0].data.position).toBe(2);
  await page.context().close();
});

test("Vremea (fondator, 13.12.2026): „rămâne la interior azi” ține locul mutării, fără să avanseze circuitul", async ({ browser }) => {
  const page = await login(browser, `gtr${S}`);
  await page.goto("/cont/gospodar/jurnal");
  const pen2 = page.locator(`[data-journal-lot="${lot}"] [data-journal-pen="2"]`);
  await pen2.getByRole("button", { name: "Rămâne la interior azi (vremea)" }).click();
  await expect(pen2.getByRole("status")).toContainText("Rămâne la interior (vremea nu permite)");
  await expect(pen2.getByRole("button", { name: "Am mutat țarcul" })).toHaveCount(0);
  const rows = (await db.query(`select data from documents where collection = 'growth-log' and data->>'lotCode' = $1 and data->>'pen' = '2'`, [lot])).rows;
  expect(rows.map((r) => r.data.type)).toEqual(["interior-vreme"]);
  expect(rows[0].data.position ?? null, "circuitul nu avansează").toBeNull();
  await page.context().close();
  const manager = await login(browser, `mtr${S}`);
  await manager.goto(`/cont/manager/gospodarii/${farm}`);
  await expect(manager.locator('[data-route-pen="2"] [data-route-weather]')).toContainText("1 zi la interior din cauza vremii");
  await manager.context().close();
});

test("G05: Managerul vede traseul simulat pe plan; după 14 mutări confirmă „traseu verificat în teren”", async ({ browser }) => {
  // Încă 13 mutări confirmate în zilele trecute pentru țarcul 2 (pozițiile 2…14), apoi una care închide circuitul (1).
  for (let i = 0; i < 14; i++) {
    const date = new Date(Date.now() - (14 - i) * 86400_000).toISOString().slice(0, 10);
    await put("growth-log", { id: randomUUID(), lotCode: lot, farmSlug: farm, pen: 2, type: "mutare", date, at: `${date}T09:00:00.000Z`, note: "", position: (((i + 1) % 14) + 1), by: "test" });
  }
  const page = await login(browser, `mtr${S}`);
  await page.goto(`/cont/manager/gospodarii/${farm}`);
  const route = page.locator("[data-manager-route]");
  await expect(route.locator('[data-circuit-pen="1"]')).toBeVisible();
  await expect(route.locator('[data-circuit-pen="2"]')).toBeVisible();
  await expect(route.locator('[data-route-pen="1"]')).toContainText("1/14 mutări · acum pe poziția 2");
  const pen2 = route.locator('[data-route-pen="2"]');
  await expect(pen2).toHaveAttribute("data-route-closed", "da");
  await pen2.getByRole("button", { name: "Traseu verificat în teren" }).click();
  await page.waitForURL(/traseu=verificat/);
  await expect(page.locator('[data-route-pen="2"]')).toContainText("Verificat în teren");
  await page.context().close();
});
