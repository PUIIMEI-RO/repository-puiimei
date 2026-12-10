import { expect, test } from "@playwright/test";
import { completeOtp } from "./otp";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * C01 (CP-GC01 P6): comenzile NU se leagă de cont după e-mail la crearea contului. Clientul autentificat leagă comanda
 * doar după ce o deschide cu PIN-ul (verificare) și doar dacă e-mailul comenzii e al contului; o comandă legată de alt
 * cont nu se poate lua.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Client-1";
const email = `leaga${S}@test.ro`;
const number = `PM2612-${S.slice(-5).toUpperCase().padStart(5, "X")}`;
let db: pg.Client;
let userId = "";

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  userId = randomUUID();
  const salt = randomBytes(16);
  await db.query(`insert into documents (collection, id, data) values ('users', $1, $2)`, [userId, JSON.stringify({ id: userId, email, username: `leaga${S}`, name: "Client Leagă", phone: "0700 000 991", role: "client", status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() })]);
  const id = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('preorders', $1, $2)`, [id, JSON.stringify({ id, number, createdAt: new Date().toISOString(), status: "confirmata", customer: { name: "Client Leagă", phone: "0700 000 991", email }, birds: 10, lotCode: null, zoneId: "ridicare-personala", address: "", notes: "", estimate: { birds: 10, avgWeightKg: 4.8, pricePerKg: 36, estimatedKg: 48, productValue: 1728, deliveryFee: 0, total: 1728 }, marketingConsent: false, trackingToken: randomBytes(24).toString("base64url") })]);
});
test.afterAll(async () => db?.end());

const row = async () => (await db.query(`select data from documents where collection = 'preorders' and data->>'number' = $1`, [number])).rows[0].data;

test("C01: fără PIN, contul nu vede comanda (nicio legare după e-mail); cu PIN o leagă, iar apoi o vede în cont", async ({ browser }) => {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", email);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await completeOtp(page, email);
  await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"));
  await page.goto("/cont/client");
  await expect(page.locator("[data-comanda]")).toHaveCount(0);
  expect((await row()).customerUserId).toBeUndefined();

  // Verificarea: PIN-ul comenzii (canal „manual” în test, citit din bază ca de la administrator).
  await page.goto(`/comanda?nr=${number}`);
  await page.fill("#number", number);
  await page.getByRole("button", { name: /Trimite-mi PIN-ul/ }).click();
  await expect(page.locator("#pin")).toBeVisible();
  const pin = (await row()).accessPin?.manual as string;
  expect(pin).toMatch(/^\d{6}$/);
  await page.fill("#pin", pin);
  await page.getByRole("button", { name: "Deschide comanda" }).click();
  await page.waitForURL((u) => u.pathname.startsWith("/comanda/"));
  await page.locator("[data-order-claim] button").click();
  await expect(page.locator("[data-order-claimed]")).toBeVisible();
  expect((await row()).customerUserId).toBe(userId);
  await page.goto("/cont/client");
  await expect(page.locator("[data-comanda]")).toHaveCount(1);
  await page.context().close();
});
