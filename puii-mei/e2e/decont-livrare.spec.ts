import { expect, test, type Browser } from "@playwright/test";
import { randomBytes } from "node:crypto";
import pg from "pg";

/**
 * GC08-06 (CP-GC08 C04, ADR-020): decontul pe livrare. Comandă de 10 pui, 30 lei/kg, avans 450 confirmat; se livrează
 * 8 pui / 28 kg → valoare 840, avans creditat 360, de plată 480. La încheiere, restul de avans (90, pentru cei 2 pui
 * nelivrați) se scade din restul de plată: nu există rambursare (fondator). Date sintetice; nicio plată reală.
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

test("livrare 8 din 10 pui (colet unic) → 840 − 450 = 390, avansul se scade integral din plată", async ({ browser }) => {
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
  for (const v of ["840,00", "450,00", "390,00"]) expect(text).toContain(v);

  // Clientul vede același decont pe pagina comenzii (deschisă de admin, care are acces).
  await a.goto(`/comanda/${row.trackingToken}`);
  const c = a.locator("[data-delivery-settlement=pe-livrare]");
  if (await c.count()) expect(num(await c.innerText())).toContain("390,00");
  await a.context().close();
});

test("la încheiere: fără restituire ulterioară; avansul real din costurile confirmate ale lotului, diferența scăzută din rest", async ({ browser }) => {
  await db.query(`update documents set data = data || '{"status":"livrata"}' where collection = 'preorders' and id = $1`, [order.id]);
  await db.query(`update documents set data = data || $2::jsonb where collection = 'parcels' and id = $1`, [order.id, JSON.stringify({ submittedAt: new Date().toISOString() })]);
  const row = (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [order.id])).rows[0].data;
  test.skip(!row.lotCode, "comanda nu a fost alocată pe un lot în acest mediu");
  const lot = (await db.query(`select data from documents where collection = 'lots' and id = $1`, [row.lotCode])).rows[0].data;
  const lotBirds = (await db.query(`select coalesce(sum((data->>'birds')::int), 0) as n from documents where collection = 'preorders' and data->>'lotCode' = $1 and data->>'status' <> 'anulata'`, [row.lotCode])).rows[0].n;
  // Costuri confirmate ale lotului: 40 lei / pui comandat pentru pui, 20 lei / pui pentru furaj (rotunde, ca să fie ușor de verificat).
  const now = new Date().toISOString();
  for (const [category, perBird] of [["pui", 25], ["furaj", 15]] as const) {
    const id = `exp-${category}-${S}`;
    await db.query(`insert into documents (collection, id, data) values ('expenses', $1, $2)`, [id, JSON.stringify({
      id, kind: "cheltuiala", invoiceNumber: `F-${S}`, farmSlug: lot.farmSlug, lotCode: row.lotCode, date: now.slice(0, 10), category, supplier: "Test", description: "test",
      amount: perBird * Number(lotBirds), createdAt: now, createdBy: "test", confirmedAt: now, confirmedBy: "test",
    })]);
  }
  const a = await admin(browser);
  await a.goto(`/admin/comenzi/${encodeURIComponent(order.number)}`);
  const box = a.locator("[data-delivery-settlement=final]");
  await expect(box).toBeVisible();
  expect(num(await box.innerText())).not.toContain("restituit");
  // 10 pui × (25 + 15) = 400 lei avans real; plătit 450 → 50 lei scăzuți din rest.
  const real = a.locator("[data-real-advance=calculat]");
  await expect(real).toBeVisible();
  const t = num(await real.innerText());
  for (const v of ["400,00", "450,00", "50,00"]) expect(t).toContain(v);
  await a.context().close();
});
