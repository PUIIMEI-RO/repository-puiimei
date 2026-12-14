import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";
import { completeOtp } from "./otp";

/**
 * Anularea comenzii (fondator, 13.12.2026):
 * - gratuită până intră țarcul comenzii în producție (puii de o zi și furajul se cumpără la pornirea țarcului);
 * - după aceea clientul CERE anularea; ea se face doar dacă altă precomandă preia locurile (avansul se rambursează de
 *   gospodărie); fără preluare, la sacrificare comanda se anulează și avansul se pierde;
 * - clientul e informat la precomandă și în contract. ECORATE nu mișcă bani. Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36).toUpperCase();
const PW = "Parola-Anulare-01";
const FARM = { lat: 47.65, lng: 26.25 };
const NEAR = { lat: 47.65, lng: 26.45 };
const farm = `anl-${S.toLowerCase()}`;
const LOT = `AN-2099-${String(Date.now()).slice(-6)}`;
const OLD = `AO-2099-${String(Date.now()).slice(-6)}`;
const user = { id: randomUUID(), email: `anulare.${S.toLowerCase()}@test.ro` };
const tok = () => randomBytes(16).toString("hex");
const orders = {
  started: { id: randomUUID(), number: `PMAN-A-${S}`, token: tok() }, // țarcul 1, pornit
  free: { id: randomUUID(), number: `PMAN-B-${S}`, token: tok() }, // țarcul 2, nepornit
  taker: { id: randomUUID(), number: `PMAN-C-${S}`, token: tok() }, // fără lot, preia
  expired: { id: randomUUID(), number: `PMAN-D-${S}`, token: tok() }, // cerere fără preluare, lot sacrificat
};
let db: pg.Client;

const doc = async (id: string) => (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [id])).rows[0].data;

async function login(browser: Browser) {
  const p = await (await browser.newContext()).newPage();
  await p.goto("/cont/autentificare?inapoi=/cont/client");
  await p.fill("input[name=email]", user.email);
  await p.fill("input[name=password]", PW);
  await p.click("button[type=submit]");
  await completeOtp(p, user.email);
  await p.waitForURL((u) => u.pathname === "/cont/client");
  return p;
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

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const put = (c: string, id: string, d: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify(d)]);
  const at = new Date().toISOString();
  const day = (n: number) => new Date(Date.now() + n * 86400_000).toISOString().slice(0, 10);
  await put("farms", farm, { id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true, coordinates: FARM });
  await put("lots", LOT, { id: LOT, code: LOT, farmSlug: farm, season: "vara", breed: "test", startDate: day(-5), growthDays: 60, totalBirds: 120, reservedBirds: 60, feed: "test", processor: "test", pens: 3, penStarts: [{ n: 1, date: day(-5), at, by: "test" }], createdAt: at });
  await put("lots", OLD, { id: OLD, code: OLD, farmSlug: farm, season: "vara", breed: "test", startDate: day(-70), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, penStarts: [{ n: 1, date: day(-70), at, by: "test" }], createdAt: at });
  const salt = randomBytes(16);
  await put("users", user.id, { id: user.id, email: user.email, name: "Client Anulare", phone: "0722 000 919", role: "client", status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: at });
  const order = (o: { id: string; number: string; token: string }, birds: number, lotCode: string | null, extra: Record<string, unknown>, minutes: number) =>
    put("preorders", o.id, {
      id: o.id, number: o.number, createdAt: new Date(Date.now() - minutes * 60_000).toISOString(), status: lotCode ? "alocata-lot" : "noua", lotCode, birds, zoneId: "suceava", address: "Strada Test 1", location: NEAR,
      customerUserId: user.id, trackingToken: o.token, notes: "", marketingConsent: false,
      estimate: { birds, avgWeightKg: 2, pricePerKg: 36, estimatedKg: birds * 2, productValue: birds * 72, deliveryFee: 0, total: birds * 72 },
      customer: { name: "Client Anulare", phone: "0722000919", email: user.email }, ...extra,
    });
  await order(orders.started, 40, LOT, { feedPayment: { status: "primita", amount: 400, confirmedAt: at, confirmedBy: "test" } }, 30);
  await order(orders.free, 20, LOT, {}, 20);
  await order(orders.taker, 30, null, {}, 10);
  await order(orders.expired, 40, OLD, { feedPayment: { status: "primita", amount: 400 }, cancelRequest: { at, by: "test", status: "in-asteptare" } }, 40);
});
test.afterAll(async () => db?.end());

test("înainte de producție: anulare gratuită; textul regulii apare la precomandă", async ({ browser }) => {
  const anon = await (await browser.newContext()).newPage();
  await anon.goto("/precomanda");
  await expect(anon.locator("[data-cancel-disclosure]")).toContainText("altcineva preia precomanda");
  await anon.context().close();

  const page = await login(browser);
  await page.goto(`/comanda/${orders.free.token}`);
  const box = page.locator("[data-cancel]");
  await expect(box).toHaveAttribute("data-cancel", "libera");
  await box.getByRole("button", { name: "Anulează comanda" }).click();
  await expect(page.locator("[data-cancel-outcome=libera]")).toBeVisible();
  const free = await doc(orders.free.id);
  expect(free.status).toBe("anulata");
  expect(free.cancellation).toMatchObject({ outcome: "libera", advance: "nimic-de-returnat" });
  await page.context().close();
});

test("după intrarea în producție: cererea de anulare, apoi preluarea de către altă precomandă (avansul de rambursat)", async ({ browser }) => {
  const page = await login(browser);
  await page.goto(`/comanda/${orders.started.token}`);
  const box = page.locator("[data-cancel]");
  await expect(box).toHaveAttribute("data-cancel", "doar-preluare");
  await expect(box.getByRole("button", { name: "Anulează comanda" })).toHaveCount(0);
  await box.locator("textarea[name=reason]").fill("Plec din țară");
  await box.getByRole("button", { name: "Cere anularea" }).click();
  await expect(page.locator("[data-cancel-pending]")).toBeVisible();
  expect((await doc(orders.started.id)).status, "comanda rămâne activă până o preia cineva").toBe("alocata-lot");
  expect((await doc(orders.started.id)).cancelRequest).toMatchObject({ status: "in-asteptare", reason: "Plec din țară" });

  const a = await admin(browser);
  await a.goto(`/admin/comenzi/${encodeURIComponent(orders.started.number)}`);
  const panel = a.locator("[data-admin-cancel]");
  await expect(panel.locator("[data-takeover-form]")).toBeVisible();
  await panel.locator("input[name=taker]").fill(orders.started.number);
  await panel.getByRole("button", { name: "Preia comanda" }).click();
  await expect(a.locator("[data-takeover-error]")).toContainText("pe ea însăși");
  await a.locator("[data-admin-cancel] input[name=taker]").fill(orders.taker.number);
  await a.locator("[data-admin-cancel]").getByRole("button", { name: "Preia comanda" }).click();
  await expect(a.locator("[data-takeover-ok]")).toContainText(orders.taker.number);

  const original = await doc(orders.started.id);
  expect(original.status).toBe("anulata");
  expect(original.cancellation).toMatchObject({ outcome: "preluata", advance: "de-rambursat", takenBy: orders.taker.number });
  const taker = await doc(orders.taker.id);
  expect(taker).toMatchObject({ lotCode: LOT, status: "alocata-lot", takeoverOf: orders.started.number, seatAt: original.createdAt });
  await a.context().close();

  await page.goto(`/comanda/${orders.started.token}`);
  await expect(page.locator("[data-cancel-outcome=preluata]")).toContainText("rambursează avansul");
  await page.context().close();
});

test("fără preluare până la sacrificare: jobul zilnic anulează comanda, avansul se pierde", async ({ request }) => {
  const secret = process.env.CRON_SECRET;
  test.skip(!secret, "CRON_SECRET nu e setat pentru teste");
  const res = await request.get("/api/cron/alerte-documente", { headers: { Authorization: `Bearer ${secret}` } });
  expect(res.status()).toBe(200);
  const expired = await doc(orders.expired.id);
  expect(expired.status).toBe("anulata");
  expect(expired.cancellation).toMatchObject({ outcome: "avans-pierdut", advance: "pierdut" });
  expect(expired.cancelRequest.status).toBe("expirata");
});
