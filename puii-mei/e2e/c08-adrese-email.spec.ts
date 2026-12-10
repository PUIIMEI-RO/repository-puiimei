import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";
import { completeOtp, latestCode } from "./otp";

/**
 * C08 / GC08-18: agenda de adrese versionată și schimbarea e-mailului prin verificare.
 * - o modificare adaugă o versiune (cea veche rămâne); arhivarea nu șterge; comanda își păstrează adresa din contract;
 * - fiecare versiune se reevaluează GEO-80 față de gospodăria comenzii active (în limită / peste limită);
 * - e-mailul se schimbă doar cu parola + codul de pe adresa nouă; adresa altui cont e refuzată; celelalte sesiuni se
 *   închid; intrarea se face apoi cu e-mailul nou. Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Adrese-C08";
const FARM = { lat: 47.65, lng: 26.25 };
const NEAR = { lat: 47.65, lng: 26.65 }; // ~30 km
const FAR = { lat: 47.65, lng: 27.52 }; // ~95 km
const users = { me: { id: randomUUID(), email: `adr.${S}@test.ro` }, other: { id: randomUUID(), email: `adr.alt.${S}@test.ro` } };
const NEW_EMAIL = `adr.nou.${S}@test.ro`;
let db: pg.Client;
let page: Page;
let orderId = "";

const userDoc = async () => (await db.query(`select data from documents where collection = 'users' and id = $1`, [users.me.id])).rows[0].data;

async function login(browser: Browser, email: string) {
  const p = await (await browser.newContext()).newPage();
  await p.goto("/cont/autentificare?inapoi=/cont/client/setari");
  await p.fill("input[name=email]", email);
  await p.fill("input[name=password]", PW);
  await p.click("button[type=submit]");
  await completeOtp(p, email);
  await p.waitForURL((u) => u.pathname === "/cont/client/setari");
  return p;
}

async function submitAddress(form: ReturnType<Page["locator"]>, v: { label: string; text: string; pin: { lat: number; lng: number } }) {
  await form.locator("input[name=label]").fill(v.label);
  await form.locator("input[name=text]").fill(v.text);
  // Pinul de pe hartă ajunge în câmpurile ascunse lat/lng (harta în sine are testele ei).
  await form.locator("input[name=lat]").evaluate((el, x) => ((el as HTMLInputElement).value = String(x)), v.pin.lat);
  await form.locator("input[name=lng]").evaluate((el, x) => ((el as HTMLInputElement).value = String(x)), v.pin.lng);
  await form.getByRole("button", { name: /Adaugă adresa|Salvează versiunea nouă/ }).click();
}

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const farm = `adr-${S}`;
  const lot = `AD-2099-${String(Date.now()).slice(-6)}`;
  const put = (c: string, id: string, d: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify(d)]);
  await put("farms", farm, { id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true, coordinates: FARM });
  await put("lots", lot, { id: lot, code: lot, farmSlug: farm, breed: "test", startDate: new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10), growthDays: 70, totalBirds: 50, reservedBirds: 10, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  for (const u of Object.values(users)) {
    const salt = randomBytes(16);
    await put("users", u.id, { id: u.id, email: u.email, name: "Client Adrese", phone: "0722 000 818", role: "client", status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() });
  }
  orderId = randomUUID();
  await put("preorders", orderId, { id: orderId, number: `PMAD-${S}`, createdAt: new Date().toISOString(), status: "alocata-lot", lotCode: lot, birds: 10, zoneId: "suceava", address: "Adresa din contract 1", location: NEAR, customerUserId: users.me.id, trackingToken: randomBytes(16).toString("hex"), estimate: { birds: 10, avgWeightKg: 2, pricePerKg: 30, estimatedKg: 20, productValue: 600, deliveryFee: 0, total: 600 }, customer: { name: "Client Adrese", phone: "0722000818", email: users.me.email } });
});
test.afterAll(async () => db?.end());

test("GC08-18: adresă nouă, versiune nouă cu reevaluare GEO-80, arhivare fără ștergere; comanda neatinsă", async ({ browser }) => {
  page = await login(browser, users.me.email);
  await submitAddress(page.locator('[data-address-form="nou"]'), { label: "Acasă", text: "Str. Morii 3, Rădăuți", pin: NEAR });
  await expect(page.getByText("Adresa a fost salvată.")).toBeVisible();
  const home = page.locator('[data-address="Acasă"]');
  await expect(home).toContainText("versiunea 1");
  await expect(home.locator("[data-geo-status]")).toHaveAttribute("data-geo-status", "eligibil");

  await home.getByText("Modifică").click();
  await submitAddress(home.locator("[data-address-form]"), { label: "Acasă", text: "Str. Departe 9, Iași", pin: FAR });
  await expect(page.getByText("Adresa a fost salvată.")).toBeVisible();
  await expect(page.locator('[data-address="Acasă"]')).toContainText("versiunea 2");
  await expect(page.locator('[data-address="Acasă"] [data-geo-status]')).toHaveAttribute("data-geo-status", "peste-limita");
  const [a] = (await userDoc()).addresses;
  expect(a.versions.map((v: { v: number; text: string }) => [v.v, v.text])).toEqual([[1, "Str. Morii 3, Rădăuți"], [2, "Str. Departe 9, Iași"]]);
  const order = (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [orderId])).rows[0].data;
  expect(order.address, "comanda păstrează adresa din contract").toBe("Adresa din contract 1");

  await page.locator('[data-address="Acasă"]').getByRole("button", { name: "Arhivează" }).click();
  await expect(page.getByText("Adresa a fost arhivată (nu ștearsă).")).toBeVisible();
  await expect(page.locator('[data-address="Acasă"]')).toHaveCount(0);
  expect((await userDoc()).addresses[0].archivedAt, "arhivată, nu ștearsă").toBeTruthy();
});

test("GC08-18: e-mailul se schimbă doar cu parola + codul de pe adresa nouă; adresa altui cont e refuzată", async ({ browser }) => {
  const other = await login(browser, users.me.email); // a doua sesiune, se închide la schimbare
  const box = page.locator("[data-email-change]");
  await box.locator("input[name=email]").fill(users.other.email);
  await box.locator("input[name=password]").fill(PW);
  await box.getByRole("button", { name: "Trimite codul pe adresa nouă" }).click();
  await expect(page.getByText("Adresa e folosită de alt cont.")).toBeVisible();

  await page.locator("[data-email-change] input[name=email]").fill(NEW_EMAIL);
  await page.locator("[data-email-change] input[name=password]").fill("gresita");
  await page.locator("[data-email-change]").getByRole("button", { name: "Trimite codul pe adresa nouă" }).click();
  await expect(page.getByText("Parola nu e corectă.")).toBeVisible();
  expect((await userDoc()).pendingEmail ?? null).toBeNull();

  await page.locator("[data-email-change] input[name=email]").fill(NEW_EMAIL);
  await page.locator("[data-email-change] input[name=password]").fill(PW);
  await page.locator("[data-email-change]").getByRole("button", { name: "Trimite codul pe adresa nouă" }).click();
  await expect(page.getByText("Ți-am trimis un cod pe adresa nouă.")).toBeVisible();
  expect((await userDoc()).email, "până la confirmare rămâne adresa veche").toBe(users.me.email);

  await page.locator("[data-email-change] input[name=code]").fill("000000");
  await page.getByRole("button", { name: "Confirmă adresa nouă" }).click();
  await expect(page.getByText(/Cod greșit|expirat/)).toBeVisible();
  await page.locator("[data-email-change] input[name=code]").fill(await latestCode(users.me.id));
  await page.getByRole("button", { name: "Confirmă adresa nouă" }).click();
  await expect(page.getByText("E-mailul contului a fost schimbat.")).toBeVisible();

  const u = await userDoc();
  expect(u.email).toBe(NEW_EMAIL);
  expect(u.contactHistory.at(-1)).toMatchObject({ field: "email", from: users.me.email, to: NEW_EMAIL });
  await other.goto("/cont/client");
  await expect(other).toHaveURL(/autentificare/, { timeout: 15_000 }); // cealaltă sesiune s-a închis
  const fresh = await login(browser, NEW_EMAIL);
  expect(new URL(fresh.url()).pathname).toBe("/cont/client/setari");
});
