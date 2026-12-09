import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import pg from "pg";

/**
 * GC08-05 (CP-GC08 C03): clientul vede producția lotului lui fără coordonate exacte și fără autori interni;
 * mortalitatea reală a lotului și efectul estimat pe comanda proprie; furajul fără costuri. Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

test("GC08-05: jurnal fără coordonate, mortalitate lot + efect propriu, furaj fără cost", async ({ browser }) => {
  test.setTimeout(120_000);
  const S = Date.now().toString(36);
  const db = new pg.Client({ connectionString: url });
  await db.connect();
  // Lot propriu, deschis, într-o gospodărie de test (celelalte loturi se închid, ca în compensare.spec).
  const slug = `prod-${S}`;
  const code = `PC-2099-${String(Date.now()).slice(-6)}`;
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [slug, JSON.stringify({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true })]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [code, JSON.stringify({ id: code, code, farmSlug: slug, breed: "test", startDate: new Date(Date.now() + 20 * 86400_000).toISOString().slice(0, 10), growthDays: 70, totalBirds: 80, reservedBirds: 0, feed: "porumb și grâu, fără promotori", processor: "test", pens: 2, createdAt: new Date().toISOString() })]);
  const page = await (await browser.newContext()).newPage();
  await page.goto("/precomanda?pui=10");
  await page.selectOption("#zoneId", "ridicare-personala");
  await page.fill("#name", "Client Productie");
  await page.fill("#phone", `07${String(Date.now()).slice(-8)}`);
  await page.fill("#email", `productie${S}@test.ro`);
  await page.check("#termsConsent");
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  const order = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`productie${S}@test.ro`])).rows[0].data;
  expect(order.lotCode).toBe(code);
  const lot = (await db.query(`select data from documents where collection = 'lots' and id = $1`, [order.lotCode])).rows[0].data;
  const at = new Date().toISOString();
  const entry = (x: Record<string, unknown>) => ({ id: randomUUID(), lotCode: lot.code, farmSlug: lot.farmSlug, date: at.slice(0, 10), at, note: "", by: "gospodar-intern@ferma.ro", ...x });
  for (const e of [
    entry({ type: "mutare", pen: 1, lat: 47.987654, lng: 26.123456, note: "Mutat pe poziția 3", position: 3 }),
    entry({ type: "mortalitate", count: 2, note: "Doi pui găsiți morți" }),
    entry({ type: "hranire", note: "Hrănire dimineața" }),
  ]) await db.query(`insert into documents (collection, id, data) values ('growth-log', $1, $2)`, [e.id, JSON.stringify(e)]);

  await page.goto(`/comanda/${order.trackingToken}`);
  const html = await page.content();
  expect(html).not.toContain("47.987654");
  expect(html).not.toContain("26.123456");
  expect(html).not.toContain("gospodar-intern@ferma.ro");
  const cifre = page.locator("#cifre");
  await expect(cifre).toContainText("Pierderi în lot");
  await expect(cifre).toContainText("2 pui");
  await expect(cifre).toContainText("Efectul estimat pe comanda ta");
  await expect(cifre).toContainText("porumb și grâu, fără promotori · 1 hrănire notată");
  await expect(cifre).not.toContainText("lei");
  await page.context().close();
  await db.end();
});
