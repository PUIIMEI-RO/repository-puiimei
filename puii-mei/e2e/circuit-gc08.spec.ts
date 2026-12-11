import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import pg from "pg";

/**
 * GC08-20 (CP-GC08 P8): circuitul sintetic complet G → C, cap-coadă, cu date sintetice și fără plăți / mesaje reale.
 * 2 gospodării → o precomandă de 30 de pui împărțită pe ambele (2 părți, 2 contracte, același client) → mortalitate în
 * lotul A, vizibilă clientului doar pentru partea lui → livrare parțială a părții A cu decont → sesizare pe partea A
 * → notificări pe fiecare parte, fără dubluri → audit pe fiecare pas → reconciliere: nimic numărat de două ori.
 * Pașii operaționali fără ecran dedicat în test (plata confirmată, coletul predat, notarea pierderii) se scriu direct în
 * bază, ca în testele de card (decont-livrare, productie-client); restul trec prin interfață.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const T = String(Date.now()).slice(-6);
const LA = `GA-2099-${T}`;
const LB = `GB-2099-${T}`;
const FA = `circ-a-${S}`;
const FB = `circ-b-${S}`;
const EMAIL = `circuit${S}@test.ro`;
let db: pg.Client;
let client: Page;
let started = "";
let parent: { id: string; number: string; trackingToken: string };
let parts: { id: string; number: string; trackingToken: string; lotCode: string; birds: number; contractVersions?: unknown[] }[] = [];

const farm = (slug: string) => ({ id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
const lot = (code: string, farmSlug: string, days: number) => ({ id: code, code, farmSlug, breed: "test", startDate: new Date(Date.now() + days * 86400_000).toISOString().slice(0, 10), growthDays: 60, totalBirds: 20, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() });
const insert = (collection: string, id: string, data: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [collection, id, JSON.stringify(data)]);
const partOf = (lotCode: string) => parts.find((p) => p.lotCode === lotCode)!;
const num = (s: string) => s.replace(/\s/g, "");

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
  started = (await db.query(`select now() as t`)).rows[0].t.toISOString();
  for (const f of [FA, FB]) await insert("farms", f, farm(f));
  await db.query(`update documents set data = data || '{"closed": true}' where collection = 'lots'`);
  await insert("lots", LA, lot(LA, FA, 20));
  await insert("lots", LB, lot(LB, FB, 22));
});
test.afterAll(async () => db?.end());

test("C01–C02: 30 de pui pe 2 gospodării → 2 părți cu contracte separate, același client, fără depășire", async ({ browser }) => {
  test.setTimeout(180_000);
  client = await (await browser.newContext()).newPage();
  await client.goto("/precomanda?pui=30");
  await client.selectOption("#zoneId", "ridicare-personala");
  await client.fill("#name", "Client Circuit");
  await client.fill("#phone", `07${T}55`);
  await client.fill("#email", EMAIL);
  await client.check("#termsConsent");
  await client.click("button[type=submit]");
  await expect(client.getByText("Mulțumim").first()).toBeVisible({ timeout: 60_000 });
  parent = (await db.query(`select data from documents where collection = 'preorders' and data->'customer'->>'email' = $1 and data->>'parentNumber' is null`, [EMAIL])).rows[0].data;

  await client.goto(`/comanda/${parent.trackingToken}`);
  await client.getByRole("button", { name: "Vezi propunerea" }).click();
  await expect(client.locator("[data-cart]")).toBeVisible({ timeout: 20_000 });
  await client.getByRole("button", { name: "Confirmă împărțirea" }).click();
  await expect.poll(async () => (await db.query(`select count(*)::int n from documents where collection = 'preorders' and data->>'parentNumber' = $1`, [parent.number])).rows[0].n, { timeout: 20_000 }).toBe(2);
  parts = (await db.query(`select data from documents where collection = 'preorders' and data->>'parentNumber' = $1`, [parent.number])).rows.map((r) => r.data);

  expect(parts.map((p) => p.lotCode).sort()).toEqual([LA, LB]);
  expect(parts.reduce((s, p) => s + p.birds, 0)).toBe(30);
  expect(new Set(parts.map((p) => p.trackingToken)).size).toBe(2);
  for (const p of parts) {
    expect(p.contractVersions?.length, `contractul părții ${p.number}`).toBeGreaterThan(0);
    expect((p as unknown as { customer: { email: string } }).customer.email).toBe(EMAIL);
  }
  const placed = (await db.query(`select data->>'lotCode' l, sum((data->>'birds')::int)::int n from documents where collection = 'preorders' and data->>'lotCode' in ($1, $2) and data->>'status' <> 'anulata' group by 1`, [LA, LB])).rows;
  for (const r of placed) expect(r.n, `locurile lotului ${r.l}`).toBeLessThanOrEqual(20);
});

test("C03: pierderea din lotul A apare doar pe partea A, fără coordonate sau costuri", async () => {
  const at = new Date().toISOString();
  const id = randomUUID();
  await insert("growth-log", id, { id, lotCode: LA, farmSlug: FA, date: at.slice(0, 10), at, type: "mortalitate", count: 2, note: "Doi pui găsiți morți", by: "gospodar-intern@ferma.ro" });
  await client.goto(`/comanda/${partOf(LA).trackingToken}`);
  const a = client.locator("#cifre");
  await expect(a).toContainText("Pierderi în lot");
  await expect(a).toContainText("2 pui");
  await expect(a).toContainText("Efectul estimat pe comanda ta");
  expect(await client.content()).not.toContain("gospodar-intern@ferma.ro");
  await client.goto(`/comanda/${partOf(LB).trackingToken}`);
  await expect(client.locator("#cifre")).not.toContainText("2 pui");
});

test("C04–C05: livrare parțială a părții A → decont pe livrare; partea B neatinsă", async ({ browser }) => {
  const A = partOf(LA);
  const now = new Date().toISOString();
  await db.query(`update documents set data = jsonb_set(data, '{estimate,pricePerKg}', '30') || $2::jsonb where collection = 'preorders' and id = $1`, [A.id, JSON.stringify({ feedPayment: { status: "primita", amount: 450, declaredAt: now, confirmedAt: now } })]);
  await insert("parcels", A.id, {
    id: A.id, preorderNumber: A.number, farmSlug: FA, lotCode: LA, birds: 8, version: 1,
    clientToken: randomBytes(24).toString("base64url"), courierToken: randomBytes(24).toString("base64url"), replacedTokens: [],
    createdAt: now, createdBy: "test", expiresOn: "2099-12-31", weightGrams: 28000, weighedAt: now, weighedBy: "test",
    delivered: { at: now, temp: 3, tempPhotoId: "t", signaturePhotoId: "s" },
  });
  const a = await admin(browser);
  await a.goto(`/admin/comenzi/${encodeURIComponent(A.number)}`);
  const box = a.locator("[data-delivery-settlement=pe-livrare]");
  await expect(box).toBeVisible();
  expect(num(await box.innerText())).toContain("840,00"); // 28 kg × 30 lei
  await a.goto(`/admin/comenzi/${encodeURIComponent(partOf(LB).number)}`);
  await expect(a.locator("[data-delivery-settlement=pe-livrare]")).toHaveCount(0);
  await a.context().close();
});

test("C06: sesizarea pe partea A e rutată și vizibilă Adminului, legată doar de partea A", async ({ browser }) => {
  const A = partOf(LA);
  await client.goto(`/comanda/${A.trackingToken}/sesizari`);
  const form = client.locator("[data-new-case]");
  await form.locator("#category").selectOption("livrare");
  await form.locator("#body").fill("Au venit 8 pui din 20; când vine restul?");
  await form.getByRole("button", { name: "Trimite sesizarea" }).click();
  await expect(client.locator("[data-case-status]")).toHaveAttribute("data-case-status", "deschisa");
  const cases = (await db.query(`select data from documents where collection = 'support-cases' and data->>'preorderId' in ($1, $2)`, [A.id, partOf(LB).id])).rows.map((r) => r.data);
  expect(cases).toHaveLength(1);
  expect(cases[0]).toMatchObject({ preorderId: A.id, category: "livrare", status: "deschisa" });
  const a = await admin(browser);
  await a.goto("/admin/sesizari");
  await expect(a.locator(`[data-case-row="${cases[0].number}"]`)).toBeVisible();
  await a.context().close();
});

test("C07 + audit + reconciliere: notificări pe fiecare parte fără dubluri; fiecare pas în audit; nimic numărat de două ori", async () => {
  const ids = [parent.id, ...parts.map((p) => p.id)];
  const log = (await db.query(`select data from documents where collection = 'notify-log' and data->>'preorderId' = any($1)`, [ids])).rows.map((r) => r.data);
  for (const p of parts) expect(log.some((r) => r.preorderId === p.id), `notificare pentru ${p.number}`).toBe(true);
  const keys = log.map((r) => `${r.preorderId}|${r.event}|${r.title}`);
  expect(new Set(keys).size, "fără mesaje duble").toBe(keys.length);
  expect(JSON.stringify(log)).not.toContain(EMAIL);

  const actions = (await db.query(`select action, result from audit_events where occurred_at >= $1 and action = any($2)`, [started, ["customer.precomanda.submitPreorder", "customer.comanda.allocationChoice", "customer.sesizari.open"]])).rows;
  for (const a of ["customer.precomanda.submitPreorder", "customer.comanda.allocationChoice", "customer.sesizari.open"]) {
    expect(actions.some((x) => x.action === a && x.result === "ok"), `audit ${a}`).toBe(true);
  }

  // Reconciliere: părțile acoperă exact comanda; fiecare pui e într-un singur lot; coletul și decontul există o dată.
  const fresh = (await db.query(`select data from documents where collection = 'preorders' and data->>'parentNumber' = $1`, [parent.number])).rows.map((r) => r.data);
  expect(fresh.reduce((s, p) => s + p.birds, 0)).toBe(30);
  const parcels = (await db.query(`select count(*)::int n from documents where collection = 'parcels' and data->>'preorderNumber' = any($1)`, [fresh.map((p) => p.number)])).rows[0].n;
  expect(parcels).toBe(1);
});
