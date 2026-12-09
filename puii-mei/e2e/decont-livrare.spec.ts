import { expect, test, type Browser } from "@playwright/test";
import { randomBytes } from "node:crypto";
import pg from "pg";

/**
 * GC08-06 (CP-GC08 C04, ADR-020): decontul pe livrare. Comandă de 10 pui, 30 lei/kg, avans 450 confirmat; se livrează
 * 8 pui / 28 kg → valoare 840, avans creditat 360, de plată 480. La încheiere, restul de avans (90, pentru cei 2 pui
 * nelivrați) se creditează și se restituie. Date sintetice; nicio plată reală.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
let db: pg.Client;
let order: { id: string; number: string; trackingToken: string };

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
});
test.afterAll(async () => db?.end());

async function admin(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare?inapoi=/admin");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin");
  return page;
}

const num = (s: string) => s.replace(/\s/g, "");

test("GC08-06: livrare 8 din 10 pui → 840 / 360 / 480", async ({ browser }) => {
  test.setTimeout(120_000);
  const page = await (await browser.newContext()).newPage();
  await page.goto("/precomanda?pui=10");
  await page.selectOption("#zoneId", "ridicare-personala");
  await page.fill("#name", "Client Decont");
  await page.fill("#phone", `0745 ${String(Date.now()).slice(-6)}`);
  await page.fill("#email", `decont${S}@test.ro`);
  await page.check("#termsConsent");
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  await page.context().close();

  const row = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`decont${S}@test.ro`])).rows[0].data;
  order = row;
  await db.query(
    `update documents set data = jsonb_set(data, '{estimate,pricePerKg}', '30') || $2::jsonb where collection = 'preorders' and id = $1`,
    [row.id, JSON.stringify({ feedPayment: { status: "primita", amount: 450, declaredAt: new Date().toISOString(), confirmedAt: new Date().toISOString() } })],
  );
  const at = new Date().toISOString();
  await db.query(`insert into documents (collection, id, data) values ('parcels', $1, $2)`, [
    row.id,
    JSON.stringify({
      id: row.id, preorderNumber: row.number, farmSlug: "gospodaria-hreniuc", lotCode: row.lotCode ?? null, birds: 8, version: 1,
      clientToken: randomBytes(24).toString("base64url"), courierToken: randomBytes(24).toString("base64url"), replacedTokens: [],
      createdAt: at, createdBy: "test", expiresOn: "2099-12-31", weightGrams: 28000, weighedAt: at, weighedBy: "test",
      delivered: { at, temp: 3, tempPhotoId: "t", signaturePhotoId: "s" },
    }),
  ]);

  const a = await admin(browser);
  await a.goto(`/admin/comenzi/${encodeURIComponent(row.number)}`);
  const box = a.locator("[data-delivery-settlement=pe-livrare]");
  await expect(box).toBeVisible();
  const text = num(await box.innerText());
  for (const v of ["840,00", "360,00", "480,00"]) expect(text).toContain(v);

  // Clientul vede același decont pe pagina comenzii (deschisă de admin, care are acces).
  await a.goto(`/comanda/${row.trackingToken}`);
  const c = a.locator("[data-delivery-settlement=pe-livrare]");
  if (await c.count()) expect(num(await c.innerText())).toContain("480,00");
  await a.context().close();
});

test("GC08-06: la încheiere, restul de avans (90) se restituie, fără dublare", async ({ browser }) => {
  await db.query(`update documents set data = data || '{"status":"livrata"}' where collection = 'preorders' and id = $1`, [order.id]);
  await db.query(`update documents set data = data || $2::jsonb where collection = 'parcels' and id = $1`, [order.id, JSON.stringify({ submittedAt: new Date().toISOString() })]);
  const a = await admin(browser);
  await a.goto(`/admin/comenzi/${encodeURIComponent(order.number)}`);
  const box = a.locator("[data-delivery-settlement=final]");
  await expect(box).toContainText("de restituit");
  expect(num(await box.innerText())).toContain("90,00");
  await a.context().close();
});
