import { expect, test, type Browser } from "@playwright/test";
import pg from "pg";

/**
 * GC08-02 / GC08-04 (CP-GC08 C02): o comandă împărțită în 2 gospodării are 2 contracte înghețate, separate (gospodăria,
 * lotul, plata fiecăreia). Schimbarea gospodăriei pe o parte cu contract cere motiv; versiunea veche rămâne în istoric.
 * Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const T = String(Date.now()).slice(-6);
const farmA = `cva-${S}`;
const farmB = `cvb-${S}`;
const A = `VA-2099-${T}`;
const B = `VB-2099-${T}`;
const A2 = `VC-2099-${T}`;
let db: pg.Client;
let parts: { id: string; number: string; lotCode: string; trackingToken: string; contractVersions: { version: number; reason: string; inputs: { farm: { slug: string } } }[] }[];

const farm = (slug: string) => ({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
const lot = (code: string, farmSlug: string, total: number, days: number) => ({ id: code, code, farmSlug, breed: "test", startDate: new Date(Date.now() + days * 86400_000).toISOString().slice(0, 10), growthDays: 60, totalBirds: total, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() });

async function admin(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare?inapoi=/admin");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin");
  return page;
}

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  for (const f of [farmA, farmB]) await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [f, JSON.stringify(farm(f))]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  for (const l of [lot(A, farmA, 20, 20), lot(B, farmB, 20, 22)]) await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [l.code, JSON.stringify(l)]);
});
test.afterAll(async () => db?.end());

test("GC08-02: comanda de 30 pui împărțită pe 2 gospodării → 2 contracte înghețate, separate", async ({ browser }) => {
  test.setTimeout(120_000);
  const page = await (await browser.newContext()).newPage();
  await page.goto("/precomanda?pui=30");
  await page.selectOption("#zoneId", "ridicare-personala");
  await page.fill("#name", "Client Contract");
  await page.fill("#phone", `0746 ${T}`);
  await page.fill("#email", `contract${S}@test.ro`);
  await page.check("#termsConsent");
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  const root = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`contract${S}@test.ro`])).rows[0].data;
  await page.goto(`/comanda/${root.trackingToken}`);
  await page.getByRole("button", { name: "Vezi propunerea" }).click();
  await expect(page.locator("[data-cart]")).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Confirmă împărțirea" }).click();
  await expect(page.locator("[data-cart]")).toHaveCount(0, { timeout: 20_000 });

  parts = (await db.query(`select data from documents where collection = 'preorders' and (data->>'number' = $1 or data->>'parentNumber' = $1) order by data->>'createdAt'`, [root.number])).rows.map((r) => r.data);
  expect(parts).toHaveLength(2);
  const farms = parts.map((p) => p.contractVersions?.[0]?.inputs.farm.slug).sort();
  expect(farms).toEqual([farmA, farmB].sort());
  for (const p of parts) expect(p.contractVersions).toHaveLength(1);

  // Fiecare parte își arată propriul contract, versiunea 1, cu gospodăria ei.
  for (const p of parts) {
    await page.goto(`/comanda/${p.trackingToken}/contract`);
    await expect(page.locator("[data-contract-version]")).toHaveAttribute("data-contract-version", "1");
    await expect(page.locator("article")).toContainText(`Gospodăria ${p.contractVersions[0].inputs.farm.slug}`);
  }
  await page.context().close();
});

test("GC08-04: schimbarea gospodăriei cere motiv; versiunea 2 „realocare”, versiunea 1 rămâne în istoric", async ({ browser }) => {
  test.setTimeout(120_000);
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [A2, JSON.stringify(lot(A2, farmA, 40, 24))]);
  const partB = parts.find((p) => p.contractVersions[0].inputs.farm.slug === farmB)!;
  const a = await admin(browser);
  const submit = async (reason?: string) => {
    await a.goto("/admin");
    const form = a.locator("form", { has: a.locator(`input[name=id][value="${partB.id}"]`) });
    await form.locator("select[name=lotCode]").selectOption(A2);
    if (reason) await form.locator("input[name=reason]").fill(reason);
    await form.getByRole("button", { name: "Alocă lotul" }).click();
    await a.waitForLoadState("networkidle");
  };
  await submit();
  let row = (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [partB.id])).rows[0].data;
  expect(row.lotCode).toBe(partB.lotCode); // fără motiv: nimic schimbat
  expect(row.contractVersions).toHaveLength(1);

  await submit("Gospodăria B nu mai poate crește lotul (renovare adăpost)");
  row = (await db.query(`select data from documents where collection = 'preorders' and id = $1`, [partB.id])).rows[0].data;
  expect(row.lotCode).toBe(A2);
  expect(row.contractVersions).toHaveLength(2);
  expect(row.contractVersions[0].inputs.farm.slug).toBe(farmB);
  expect(row.contractVersions[1]).toMatchObject({ version: 2, reason: "realocare" });
  await a.goto(`/admin/comenzi/${encodeURIComponent(row.number)}/contract`);
  await expect(a.locator("[data-contract-version]")).toHaveAttribute("data-contract-version", "2");
  await expect(a.locator("[data-contract-history]")).toContainText("renovare adăpost");
  await a.context().close();
});
