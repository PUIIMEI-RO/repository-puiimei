import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";
import { completeOtp } from "./otp";

/**
 * C08 / GC08-17, GC08-18: setări și securitate pentru client.
 * - parolă + cod pe e-mail la fiecare sesiune; codul greșit e refuzat; cookie-ul e de sesiune (fără „ține-mă minte”);
 * - sesiuni pe server: lista, închiderea unei alte sesiuni, ieșirea închide sesiunea și pe server (cookie-ul copiat nu
 *   mai merge);
 * - rectificare cu parolă și istoric; export fără secrete; dezactivare cu obligații active → în așteptare, apoi
 *   dezactivare (fără ștergere) procesată de Admin. Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const EMAIL = `c08.${S}@test.ro`;
const PW = "Parola-Client-C08";
let db: pg.Client;
let userId = "";
let orderId = "";
let main: Page;

const doc = async (collection: string, id: string) => (await db.query(`select data from documents where collection = $1 and id = $2`, [collection, id])).rows[0]?.data;
const sessionsOf = async () => (await db.query(`select data from documents where collection = 'auth-sessions' and data->>'userId' = $1`, [userId])).rows.map((r) => r.data);

async function loginClient(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare?inapoi=/cont/client/setari");
  await page.fill("input[name=email]", EMAIL);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await completeOtp(page, EMAIL);
  await page.waitForURL((u) => u.pathname === "/cont/client/setari");
  return page;
}

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const salt = randomBytes(16);
  userId = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('users', $1, $2)`, [
    userId,
    JSON.stringify({ id: userId, email: EMAIL, name: "Client C08", phone: "0722 000 808", role: "client", status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() }),
  ]);
  orderId = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('preorders', $1, $2)`, [
    orderId,
    JSON.stringify({ id: orderId, number: `PMC8-${S}`, createdAt: new Date().toISOString(), status: "alocata-lot", birds: 10, zoneId: "ridicare-personala", customerUserId: userId, trackingToken: randomBytes(16).toString("hex"), estimate: { birds: 10, avgWeightKg: 2, pricePerKg: 30, estimatedKg: 20, productValue: 600, deliveryFee: 0, total: 600 }, customer: { name: "Client C08", phone: "0722000808", email: EMAIL } }),
  ]);
});
test.afterAll(async () => db?.end());

test("GC08-17: parolă + cod pe e-mail; codul greșit e refuzat; cookie de sesiune, fără „ține-mă minte”", async ({ browser }) => {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", EMAIL);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await expect(page.locator("[data-otp-form]")).toBeVisible();
  await page.goto("/cont/client");
  await expect(page).toHaveURL(/autentificare/, { timeout: 15_000 }); // parola singură nu deschide profilul
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", EMAIL);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  await page.fill("input[name=code]", "000000");
  await page.getByRole("button", { name: "Confirmă codul" }).click();
  await expect(page.getByText(/Cod greșit|expirat/)).toBeVisible();

  main = await loginClient(browser);
  const cookie = (await main.context().cookies()).find((c) => c.name === "puii_sesiune")!;
  expect(cookie.expires, "cookie de sesiune al browserului").toBe(-1);
  const s = await sessionsOf();
  expect(s.some((x) => x.method === "parola+otp" && !x.revokedAt)).toBe(true);
  // Codul nu apare în clar nicăieri (doar amprenta).
  const leak = await db.query(`select count(*)::int n from documents where collection in ('auth-challenges', 'outbox') and data::text ~ 'Codul pentru intrarea în cont este [0-9]{6}' and data->>'status' is distinct from 'pending'`);
  expect(leak.rows[0].n).toBe(0);
});

test("GC08-17: sesiunile pe server — închiderea altei sesiuni și ieșirea invalidează cookie-ul copiat", async ({ browser }) => {
  const other = await loginClient(browser);
  await main.goto("/cont/client/setari");
  await expect(main.locator("[data-session]")).toHaveCount(2);
  await main.locator('[data-session="alta"]').getByRole("button", { name: "Închide" }).click();
  await expect(main.getByText("Sesiunea a fost închisă.")).toBeVisible();
  await other.goto("/cont/client");
  await expect(other).toHaveURL(/autentificare/);

  // Ieșirea închide sesiunea și pe server: un cookie copiat înainte nu mai deschide contul.
  const third = await loginClient(browser);
  const copied = await third.context().cookies();
  await third.evaluate(() => fetch("/cont/iesire", { method: "POST" }));
  const replay = await (await browser.newContext()).newPage();
  await replay.context().addCookies(copied);
  await replay.goto("/cont/client");
  await expect(replay).toHaveURL(/autentificare/);
});

test("GC08-18: rectificare cu parolă și istoric; export fără secrete", async () => {
  await main.goto("/cont/client/setari");
  const form = main.locator("[data-rectify]");
  await form.locator("input[name=phone]").fill("+40 733 000 808");
  await form.locator("input[name=password]").fill("gresita");
  await form.getByRole("button", { name: "Salvează" }).click();
  await expect(main.getByText("Parola nu e corectă.")).toBeVisible();
  await form.locator("input[name=phone]").fill("+40 733 000 808");
  await form.locator("input[name=password]").fill(PW);
  await form.getByRole("button", { name: "Salvează" }).click();
  await expect(main.getByText("Datele au fost salvate.")).toBeVisible();
  const u = await doc("users", userId);
  expect(u.phone).toBe("0733000808");
  expect(u.contactHistory).toEqual([expect.objectContaining({ field: "phone", from: "0722 000 808", to: "0733000808" })]);

  const exp = main.locator("[data-export]");
  await exp.locator("input[name=password]").fill(PW);
  const [download] = await Promise.all([main.waitForEvent("download"), exp.getByRole("button", { name: "Descarcă datele mele" }).click()]);
  const text = await (await download.createReadStream()).toArray().then((b) => Buffer.concat(b).toString("utf8"));
  const data = JSON.parse(text);
  expect(data.cont.email).toBe(EMAIL);
  expect(data.comenzi.map((o: { numar: string }) => o.numar)).toContain(`PMC8-${S}`);
  for (const secret of ["passwordHash", "scrypt$", "setupToken", "codeHash"]) expect(text).not.toContain(secret);
});

test("GC08-18: dezactivarea cu obligații active rămâne în așteptare; fără obligații, Adminul dezactivează (fără ștergere)", async ({ browser }) => {
  await main.goto("/cont/client/setari");
  await expect(main.locator("[data-obligations]")).toContainText(`PMC8-${S}`);
  const sec = main.locator("[data-deactivation]");
  await sec.locator("input[name=password]").fill(PW);
  await sec.getByRole("button", { name: "Cer dezactivarea contului" }).click();
  await expect(main.locator("[data-request-status]")).toHaveAttribute("data-request-status", "in-asteptare");

  const admin = await (await browser.newContext()).newPage();
  await admin.goto("/cont/autentificare?inapoi=/admin/cereri-cont");
  await admin.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await admin.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await admin.click("button[type=submit]");
  await admin.waitForURL((u) => u.pathname === "/admin/cereri-cont");
  const req = admin.locator("[data-request]", { hasText: EMAIL });
  await req.getByRole("button", { name: "Dezactivează contul" }).click();
  await expect(admin.getByRole("status")).toContainText("obligații active");
  expect((await doc("users", userId)).status).toBe("activ");

  await db.query(`update documents set data = data || '{"status": "livrata"}' where collection = 'preorders' and id = $1`, [orderId]);
  await admin.goto("/admin/cereri-cont");
  await admin.locator("[data-request]", { hasText: EMAIL }).getByRole("button", { name: "Dezactivează contul" }).click();
  await expect(admin.getByRole("status")).toContainText("dezactivat (nu șters)");
  const u = await doc("users", userId);
  expect(u.status).toBe("dezactivat");
  expect(await doc("preorders", orderId), "comanda rămâne").toBeTruthy();
  expect((await sessionsOf()).every((s) => s.revokedAt)).toBe(true);
  await main.goto("/cont/client");
  await expect(main).toHaveURL(/autentificare/);
});
