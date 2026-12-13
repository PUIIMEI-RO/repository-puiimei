import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * SC-041 (fondator, 13.12.2026): ECORATE nu este intermediar; îi facturează gospodăriei (producătorul local) servicii de
 * consultanță și administrare. Decont lot (partea „companie”: 10 kg × 3 lei = 30 lei) → ciornă → emitere blocată fără
 * date fiscale reale → MASTER completează ECORATE, Adminul completează entitatea gospodăriei → factură numerotată cu TVA
 * → plătită din contul gospodăriei → gospodarul o vede. Date sintetice (CUI-uri de test cu cifra de control corectă).
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `onorariu-${T}`;
const LOT = `ON-2099-${T}`;
const EMAIL = `gospodar.onorariu.${T}@test.ro`;
const PW = "Parola-Gospodar-O1";
let db: pg.Client;

async function login(browser: Browser, email: string, pw: string, to: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto(`/cont/autentificare?inapoi=${encodeURIComponent(to)}`);
  await page.fill("input[name=email]", email);
  await page.fill("input[name=password]", pw);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === to);
  return page;
}
const admin = (b: Browser) => login(b, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345", "/admin");

test.beforeAll(async ({ request }) => {
  await request.get("/precomanda"); // creează turnul pe o bază nouă
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const now = new Date().toISOString();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  await put("farms", FARM, { slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("lots", LOT, { code: LOT, farmSlug: FARM, breed: "test", startDate: "2026-09-01", growthDays: 60, totalBirds: 40, reservedBirds: 2, feed: "f", processor: "p", pens: 1, closed: true, createdAt: now });
  const parcelId = randomUUID();
  await put("parcels", parcelId, { preorderNumber: `PM-ON-${T}`, farmSlug: FARM, lotCode: LOT, birds: 2, version: 1, clientToken: randomUUID(), courierToken: randomUUID(), replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2026-12-31", weightGrams: 10000 });
  await put("settlements", parcelId, {
    lotCode: LOT, farmSlug: FARM, preorderNumber: `PM-ON-${T}`, season: "toamna", deliveredGrams: 10000, priceBaniPerKg: 3000, tariffVersion: "v2-test", grossBani: 30000,
    parts: [{ role: "companie", baniPerKg: 300, bani: 3000 }, { role: "manager-local", baniPerKg: 100, bani: 1000 }], repayment: null, availableBani: 26000, at: now, by: "test",
  });
  const salt = randomBytes(16);
  const id = randomUUID();
  await put("users", id, { email: EMAIL, name: "Gospodar Onorariu", phone: "0722 000 707", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: now });
});
test.afterAll(async () => {
  // Datele fiscale de test ale ECORATE nu rămân în bază (celelalte teste pornesc fără ele).
  await db?.query(`delete from documents where collection = 'settings' and id = 'facturare-ecorate'`).catch(() => undefined);
  await db?.end();
});

test("SC-041: ciornă din decont → emitere blocată → date fiscale → factură numerotată cu TVA → plătită → gospodarul o vede", async ({ browser }) => {
  test.setTimeout(120_000);
  const a = await admin(browser);
  await a.goto("/admin/onorarii");
  const row = a.locator(`[data-unbilled-lot="${LOT}"]`);
  await expect(row).toContainText("30,00 lei");
  await Promise.all([a.waitForURL(/\/admin\/onorarii\/[0-9a-f-]+\?ok=/), row.getByRole("button", { name: "Creează ciorna" }).click()]);
  const invoiceUrl = a.url().split("?")[0];
  await expect(a.locator("[data-fee-invoice]")).toHaveAttribute("data-status", "ciorna");
  await expect(a.locator("[data-net]")).toHaveText("30,00 lei");
  // Nu se inventează nimic: fără datele fiscale reale, emiterea e blocată.
  await expect(a.locator("[data-blockers]")).toContainText("Datele fiscale ECORATE nu sunt configurate");
  await expect(a.locator("[data-blockers]")).toContainText("Datele fiscale ale gospodăriei");
  await expect(a.getByRole("button", { name: "Emite factura" })).toBeDisabled();
  // A doua ciornă pentru același lot nu se poate face (dubla facturare e refuzată).
  await a.goto("/admin/onorarii");
  await expect(a.locator(`[data-unbilled-lot="${LOT}"]`)).toHaveCount(0);

  // MASTER: datele ECORATE (sintetice); „în curs de înființare” ar bloca în continuare emiterea.
  await a.goto("/master/facturare");
  const f = a.locator("[data-issuer-form]");
  await f.locator("input[name=legalName]").fill("ECORATE TEST S.R.L.");
  await f.locator("input[name=cui]").fill("RO99000018");
  await f.locator("input[name=regCom]").fill("J33/0000/2026");
  await f.locator("input[name=address]").fill("Str. Test 1, Suceava");
  await f.locator("input[name=iban]").fill("RO49AAAA1B31007593840000");
  await f.locator("input[name=bank]").fill("Banca Test");
  await f.locator("input[name=vatRatePct]").fill("21");
  await f.locator("input[name=series]").fill("tst");
  await f.locator("input[name=paymentTermDays]").fill("15");
  await f.getByRole("button", { name: "Salvează datele de facturare" }).click();
  await expect(a.getByText("Datele de facturare ECORATE au fost salvate.")).toBeVisible();

  // Admin (financiar): entitatea gospodăriei; un CUI greșit e refuzat.
  await a.goto(`/admin/gospodarii/${FARM}#fiscal`);
  const fis = a.locator("[data-farm-fiscal]");
  await fis.locator("input[name=legalName]").fill(`PFA Test ${T}`);
  await fis.locator("input[name=cui]").fill("99000019");
  await fis.locator("input[name=address]").fill("Sat Test, jud. Suceava");
  await fis.getByRole("button", { name: "Salvează datele fiscale" }).click();
  await expect(a.locator("[data-farm-fiscal]")).toContainText("CUI-ul gospodăriei nu e valid");
  await a.locator("[data-farm-fiscal] input[name=legalName]").fill(`PFA Test ${T}`);
  await a.locator("[data-farm-fiscal] input[name=cui]").fill("99000026");
  await a.locator("[data-farm-fiscal] input[name=address]").fill("Sat Test, jud. Suceava");
  await a.locator("[data-farm-fiscal]").getByRole("button", { name: "Salvează datele fiscale" }).click();
  await expect(a.getByText("Datele fiscale au fost salvate.")).toBeVisible();

  // Emiterea: număr din serie, TVA 21% (6,30 lei), total 36,30 lei, instantaneele părților.
  await a.goto(invoiceUrl);
  await expect(a.locator("[data-blockers]")).toHaveCount(0);
  await a.getByRole("button", { name: "Emite factura" }).click();
  await expect(a.getByText("Factura a fost emisă.")).toBeVisible();
  await expect(a.locator("[data-fee-invoice]")).toHaveAttribute("data-status", "emisa");
  await expect(a.getByRole("heading", { name: /Factura TST-\d{4}-\d{5}/ })).toBeVisible();
  await expect(a.locator("[data-total]")).toHaveText("36,30 lei");
  await expect(a.locator("[data-fee-invoice]")).toContainText(`PFA Test ${T}`);
  await expect(a.getByRole("button", { name: "Anulează ciorna" })).toHaveCount(0);

  // Plata, din contul gospodăriei, cu referința ordinului de plată.
  await a.locator("[data-pay-form] input[name=reference]").fill(`OP ${T}`);
  await a.getByRole("button", { name: "Marchează plătită" }).click();
  await expect(a.getByText("Plata a fost înregistrată.")).toBeVisible();
  await expect(a.locator("[data-paid]")).toContainText(`OP ${T}`);

  // Gospodarul vede factura primită (doar pe a lui).
  const g = await login(browser, EMAIL, PW, "/cont/gospodar");
  await g.goto("/cont/gospodar/onorarii");
  await expect(g.locator("[data-fee-invoice]")).toHaveCount(1);
  await expect(g.locator("[data-fee-invoice]")).toHaveAttribute("data-status", "platita");
  await expect(g.locator("[data-total]")).toHaveText("36,30 lei");

  // Gospodarul nu are acces la paginile Admin ale facturilor.
  await g.goto(invoiceUrl);
  await expect(g).not.toHaveURL(/\/admin\/onorarii/);
});
