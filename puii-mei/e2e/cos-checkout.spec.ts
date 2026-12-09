import { expect, test, type Browser } from "@playwright/test";
import pg from "pg";

/**
 * GC08-03 (CP-GC08 C02): coșul în checkout ține locurile pe toate loturile (tot sau nimic), cu expirare.
 * - Două checkout-uri simultane nu depășesc capacitatea loturilor.
 * - Un coș expirat eliberează doar locurile ținute; comenzile confirmate rămân neatinse.
 * Date sintetice: 2 gospodării cu câte un lot de 20 de locuri.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const T = String(Date.now()).slice(-6);
const A = `KA-2099-${T}`;
const B = `KB-2099-${T}`;
let db: pg.Client;
const tokens: Record<string, string> = {};

const farm = (slug: string) => ({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
const lot = (code: string, farmSlug: string, days: number) => ({ id: code, code, farmSlug, breed: "test", startDate: new Date(Date.now() + days * 86400_000).toISOString().slice(0, 10), growthDays: 70, totalBirds: 20, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() });

async function order(browser: Browser, tag: string, birds: number) {
  const page = await (await browser.newContext()).newPage();
  await page.goto(`/precomanda?pui=${birds}`);
  await page.selectOption("#zoneId", "ridicare-personala");
  await page.fill("#name", `Client ${tag}`);
  await page.fill("#phone", `07${T}${(tag.charCodeAt(0) % 90) + 10}`);
  await page.fill("#email", `cos${tag}${S}@test.ro`);
  await page.check("#termsConsent");
  await page.click("button[type=submit]");
  await expect(page.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  const row = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1`, [`cos${tag}${S}@test.ro`])).rows[0].data;
  tokens[tag] = row.trackingToken;
  return page;
}
const rowOf = async (tag: string) => (await db.query(`select data from documents where collection = 'preorders' and data->>'trackingToken' = $1`, [tokens[tag]])).rows[0].data;
const placed = async () =>
  (await db.query(`select data->>'lotCode' as lot, sum((data->>'birds')::int) as n from documents where collection = 'preorders' and data->>'lotCode' in ($1, $2) and data->>'status' <> 'anulata' group by 1`, [A, B])).rows;

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  for (const f of [`ka-${S}`, `kb-${S}`]) await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [f, JSON.stringify(farm(f))]);
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  for (const l of [lot(A, `ka-${S}`, 20), lot(B, `kb-${S}`, 22)]) await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [l.code, JSON.stringify(l)]);
});
test.afterAll(async () => db?.end());

test("GC08-03: două checkout-uri simultane (30 + 30 pui, 40 de locuri) nu depășesc capacitatea", async ({ browser }) => {
  test.setTimeout(180_000);
  const [pa, pb] = [await order(browser, "a", 30), await order(browser, "b", 30)];
  await Promise.all([pa.goto(`/comanda/${tokens.a}`), pb.goto(`/comanda/${tokens.b}`)]);
  await Promise.all([pa.getByRole("button", { name: "Vezi propunerea" }).click(), pb.getByRole("button", { name: "Vezi propunerea" }).click()]);
  await Promise.all([pa.waitForLoadState("networkidle"), pb.waitForLoadState("networkidle")]);
  const [ca, cb] = [(await rowOf("a")).cart, (await rowOf("b")).cart];
  const held = (c: { parts: { birds: number }[] } | null) => (c?.parts ?? []).reduce((s, x) => s + x.birds, 0);
  expect(held(ca) + held(cb)).toBeLessThanOrEqual(40);
  expect(held(ca) + held(cb)).toBe(40); // tot ce era liber e ținut, fără depășire

  // Ambii confirmă: locurile alocate pe loturi nu depășesc 20 / lot.
  for (const pg2 of [pa, pb]) {
    await pg2.reload();
    if (await pg2.getByRole("button", { name: "Confirmă împărțirea" }).count()) {
      await pg2.getByRole("button", { name: "Confirmă împărțirea" }).click();
      await pg2.waitForLoadState("networkidle");
    }
  }
  for (const r of await placed()) expect(Number(r.n)).toBeLessThanOrEqual(20);
  expect((await placed()).reduce((s, r) => s + Number(r.n), 0)).toBe(40);
  await pa.context().close();
  await pb.context().close();
});

test("GC08-03: coșul expirat nu mai ține locuri și nu atinge comenzile confirmate", async ({ browser }) => {
  test.setTimeout(180_000);
  const before = await placed();
  const C = `KC-2099-${T}`;
  await db.query(`insert into documents (collection, id, data) values ('lots', $1, $2)`, [C, JSON.stringify(lot(C, `ka-${S}`, 24))]);
  // „c” vrea 30: lotul C are 20 → propunere cu 20 ținute + 10 în așteptare.
  const pc = await order(browser, "c", 30);
  await pc.goto(`/comanda/${tokens.c}`);
  await pc.getByRole("button", { name: "Vezi propunerea" }).click();
  await expect(pc.locator("[data-cart]")).toBeVisible({ timeout: 20_000 });
  expect((await rowOf("c")).cart.parts).toEqual([expect.objectContaining({ lotCode: C, birds: 20 })]);
  // Cât timp coșul e activ, altă comandă NU primește locurile ținute.
  await (await order(browser, "d", 20)).context().close();
  expect((await rowOf("d")).lotCode).toBeFalsy();
  // Coșul expiră (în comandă și în registrul lotului).
  await db.query(`update documents set data = jsonb_set(data, '{cart,expiresAt}', '"2000-01-01T00:00:00.000Z"') where collection = 'preorders' and data->>'trackingToken' = $1`, [tokens.c]);
  await db.query(
    `update documents set data = jsonb_set(data, '{checkoutHolds}', (select jsonb_object_agg(k, jsonb_set(v, '{expiresAt}', '"2000-01-01T00:00:00.000Z"')) from jsonb_each(data->'checkoutHolds') as e(k, v))) where collection = 'lot-seats' and id = $1`,
    [C],
  );
  await pc.reload();
  await expect(pc.locator("[data-cart]")).toHaveCount(0);
  // Acum o comandă nouă de 20 primește lotul C direct: hold-ul expirat nu mai blochează nimic.
  await (await order(browser, "e", 20)).context().close();
  expect((await rowOf("e")).lotCode).toBe(C);
  // Comenzile confirmate anterior (loturile A și B) au rămas neatinse.
  expect(await placed()).toEqual(before);
  await pc.context().close();
});
