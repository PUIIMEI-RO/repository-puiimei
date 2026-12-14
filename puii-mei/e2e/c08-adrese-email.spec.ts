import { expect, test, type Browser, type Page } from "@playwright/test";
import { createHmac, randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";
import { completeOtp, latestCode } from "./otp";

/**
 * C08 / GC08-18: adresa de livrare unică și schimbarea e-mailului prin verificare.
 * - adresa e a comenzii (fondator, 13.12.2026): se schimbă din pagina comenzii, înainte de sacrificare, doar în limita
 *   GEO-80 față de gospodărie; istoricul se păstrează; agenda de adrese din cont nu mai există;
 * - e-mailul se schimbă din cont: parola + codul de pe adresa VECHE, apoi linkul de activare de pe adresa nouă (decizia
 *   fondatorului, 13.12.2026); adresa altui cont e refuzată; celelalte sesiuni se închid; intrarea se face apoi cu
 *   e-mailul nou. Date sintetice.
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
const TOKEN = randomBytes(16).toString("hex");
const LOT = `AD-2099-${String(Date.now()).slice(-6)}`;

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

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const farm = `adr-${S}`;
  const lot = LOT;
  const put = (c: string, id: string, d: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify(d)]);
  await put("farms", farm, { id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true, coordinates: FARM });
  await put("lots", lot, { id: lot, code: lot, farmSlug: farm, breed: "test", startDate: new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10), growthDays: 70, totalBirds: 50, reservedBirds: 10, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  for (const u of Object.values(users)) {
    const salt = randomBytes(16);
    await put("users", u.id, { id: u.id, email: u.email, name: "Client Adrese", phone: "0722 000 818", role: "client", status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() });
  }
  orderId = randomUUID();
  await put("preorders", orderId, { id: orderId, number: `PMAD-${S}`, createdAt: new Date().toISOString(), status: "alocata-lot", lotCode: lot, birds: 10, zoneId: "suceava", address: "Adresa din contract 1", location: NEAR, customerUserId: users.me.id, trackingToken: TOKEN, estimate: { birds: 10, avgWeightKg: 2, pricePerKg: 30, estimatedKg: 20, productValue: 600, deliveryFee: 0, total: 600 }, customer: { name: "Client Adrese", phone: "0722000818", email: users.me.email } });
});
test.afterAll(async () => db?.end());

test("Adresa unică (fondator, 13.12.2026): se schimbă din comandă, înainte de sacrificare, în aceeași limită de km", async ({ browser }) => {
  page = await login(browser, users.me.email);
  await expect(page.locator("[data-addresses]")).toContainText("o singură adresă de livrare");
  await expect(page.locator("[data-address-form]")).toHaveCount(0); // agenda de adrese nu mai există

  const order = await page.context().newPage();
  await order.goto(`/comanda/${TOKEN}`);
  await order.locator("[data-address-link]").click();
  await expect(order).toHaveURL(new RegExp(`/comanda/${TOKEN}/adresa`));
  await expect(order.locator("[data-current-address]")).toContainText("Adresa din contract 1");
  const form = order.locator("[data-delivery-address-form]");
  const submit = async (text: string, pin: { lat: number; lng: number }) => {
    await form.locator("input[name=address]").fill(text);
    // Pinul de pe hartă ajunge în câmpurile ascunse lat/lng (harta în sine are testele ei).
    await form.locator("input[name=lat]").evaluate((el, x) => ((el as HTMLInputElement).value = String(x)), pin.lat);
    await form.locator("input[name=lng]").evaluate((el, x) => ((el as HTMLInputElement).value = String(x)), pin.lng);
    await form.getByRole("button", { name: "Salvează adresa nouă" }).click();
  };
  await submit("Str. Departe 9, Iași", FAR);
  await expect(order.locator("[data-address-error]")).toContainText("km");
  const doc = async () => (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [orderId])).rows[0].data;
  expect((await doc()).address, "peste limită: adresa rămâne").toBe("Adresa din contract 1");

  await submit("Str. Morii 3, Rădăuți", NEAR);
  await expect(order.locator("[data-address-saved]")).toBeVisible();
  await expect(order.locator("[data-current-address]")).toContainText("Str. Morii 3, Rădăuți");
  const after = await doc();
  expect(after.address).toBe("Str. Morii 3, Rădăuți");
  expect(after.addressHistory).toHaveLength(1);
  expect(after.addressHistory[0]).toMatchObject({ from: "Adresa din contract 1", to: "Str. Morii 3, Rădăuți" });
  expect(after.geo.status).toBe("eligibil");

  // După sacrificare (lotul pornit acum 80 de zile, 70 de creștere), adresa nu se mai schimbă.
  await db.query(`update documents set data = jsonb_set(data, '{startDate}', to_jsonb($2::text)) where collection = 'lots' and id = $1`, [LOT, new Date(Date.now() - 80 * 86400_000).toISOString().slice(0, 10)]);
  await order.goto(`/comanda/${TOKEN}/adresa`);
  await expect(order.locator("[data-address-locked]")).toContainText("înainte de sacrificare");
  await expect(order.locator("[data-delivery-address-form]")).toHaveCount(0);
  await order.close();
});

test("GC08-18: e-mailul se schimbă cu parola + codul de pe adresa veche + linkul de pe adresa nouă", async ({ browser }) => {
  const other = await login(browser, users.me.email); // a doua sesiune, se închide la schimbare
  const box = page.locator("[data-email-change]");
  const send = () => page.locator("[data-email-change]").getByRole("button", { name: "Trimite codul pe adresa de acum" }).click();
  await box.locator("input[name=email]").fill(users.other.email);
  await box.locator("input[name=password]").fill(PW);
  await send();
  await expect(page.getByText("Adresa e folosită de alt cont.")).toBeVisible();

  await page.locator("[data-email-change] input[name=email]").fill(NEW_EMAIL);
  await page.locator("[data-email-change] input[name=password]").fill("gresita");
  await send();
  await expect(page.getByText("Parola nu e corectă.")).toBeVisible();
  expect((await userDoc()).pendingEmail ?? null).toBeNull();

  await page.locator("[data-email-change] input[name=email]").fill(NEW_EMAIL);
  await page.locator("[data-email-change] input[name=password]").fill(PW);
  await send();
  await expect(page.getByText("Ți-am trimis un cod pe adresa de acum.")).toBeVisible();
  expect((await userDoc()).pendingEmail).toMatchObject({ email: NEW_EMAIL, stage: "cod" });

  await page.locator("[data-email-change] input[name=code]").fill("000000");
  await page.getByRole("button", { name: "Confirmă codul" }).click();
  await expect(page.getByText(/Cod greșit|expirat/)).toBeVisible();
  await page.locator("[data-email-change] input[name=code]").fill(await latestCode(users.me.id));
  await page.getByRole("button", { name: "Confirmă codul" }).click();
  await expect(page.getByText("Ți-am trimis un link de activare pe adresa nouă.")).toBeVisible();
  await expect(page.locator("[data-email-stage=link]")).toBeVisible();
  const pending = (await userDoc()).pendingEmail;
  expect(pending).toMatchObject({ email: NEW_EMAIL, stage: "link" });
  expect(JSON.stringify(pending), "doar amprenta linkului se păstrează").not.toMatch(/email-nou\?t=/);
  expect((await userDoc()).email, "până la activare rămâne adresa veche").toBe(users.me.email);

  // Linkul din e-mail nu se poate citi (outbox-ul păstrează doar trimiterea). Testul pune un link cunoscut, semnat cu
  // SESSION_SECRET-ul serverului de test, exact cum îl semnează aplicația.
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET lipsește în mediul testelor E2E.");
  const linkSecret = randomBytes(24).toString("base64url");
  const linkHash = createHmac("sha256", secret).update(`email-link:${users.me.id}:${linkSecret}`).digest("hex");
  await db.query(`update documents set data = jsonb_set(data, '{pendingEmail,linkHash}', to_jsonb($2::text)) where collection = 'users' and id = $1`, [users.me.id, linkHash]);

  const anon = await (await browser.newContext()).newPage();
  await anon.goto(`/cont/email-nou?t=${users.me.id}.gresit`);
  await expect(anon.locator("[data-email-link-invalid]")).toBeVisible();
  await anon.goto(`/cont/email-nou?t=${encodeURIComponent(`${users.me.id}.${linkSecret}`)}`);
  await expect(anon.locator("[data-email-activate]")).toContainText(NEW_EMAIL);
  expect((await userDoc()).email, "deschiderea linkului nu activează singură adresa").toBe(users.me.email);
  await anon.getByRole("button", { name: "Activează adresa nouă" }).click();
  await expect(anon.locator("[data-email-activated]")).toBeVisible();

  const u = await userDoc();
  expect(u.email).toBe(NEW_EMAIL);
  expect(u.pendingEmail ?? null).toBeNull();
  expect(u.contactHistory.at(-1)).toMatchObject({ field: "email", from: users.me.email, to: NEW_EMAIL });
  await anon.goto(`/cont/email-nou?t=${encodeURIComponent(`${users.me.id}.${linkSecret}`)}`);
  await expect(anon.locator("[data-email-link-invalid]"), "linkul se folosește o singură dată").toBeVisible();
  await other.goto("/cont/client");
  await expect(other).toHaveURL(/autentificare/, { timeout: 15_000 }); // celelalte sesiuni s-au închis
  const fresh = await login(browser, NEW_EMAIL);
  expect(new URL(fresh.url()).pathname).toBe("/cont/client/setari");
});
