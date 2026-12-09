import { expect, test, type Browser, type Page } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import pg from "pg";

/**
 * GC08-09 / GC08-11 (CP-GC08 C05): dovezi obligatorii la fiecare oprire.
 * - Fără GPS și fără motiv → ridicarea e refuzată; cu motiv → excepție auditată (nu ridicare „normală”).
 * - Temperatură în afara 0–4 °C la predare → incident; coletul NU se predă până la evaluarea adminului.
 * - Adminul închide incidentul „conform după evaluare” (cu notă) → predarea continuă, temperatura reală rămâne în dovezi.
 * Date sintetice.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const PICKUP = "6481";
let db: pg.Client;
const tourId = randomUUID();
const parcelId = randomUUID();
const tourToken = randomBytes(24).toString("base64url");
const courierToken = randomBytes(24).toString("base64url");
const clientToken = randomBytes(24).toString("base64url");
let courier: Page;

const parcelRow = async () => (await db.query(`select data from documents where collection = 'parcels' and id = $1`, [parcelId])).rows[0].data;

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
  const now = new Date().toISOString();
  await db.query(`insert into documents (collection, id, data) values ('tours', $1, $2)`, [tourId, JSON.stringify({
    id: tourId, code: `T-${tourId.slice(0, 6)}`, farmSlug: "gospodaria-hreniuc", date: now.slice(0, 10), createdBy: "test", createdAt: now,
    status: "planificata", parcelIds: [parcelId], durationHours: 8, token: tourToken, pickupPin: PICKUP, failedPins: 0, locked: false, extensions: [],
  })]);
  await db.query(`insert into documents (collection, id, data) values ('parcels', $1, $2)`, [parcelId, JSON.stringify({
    id: parcelId, preorderNumber: `PM9912-${parcelId.slice(0, 5).toUpperCase()}`, farmSlug: "gospodaria-hreniuc", lotCode: null, birds: 4, version: 1,
    clientToken, courierToken, replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2099-12-31",
    weightGrams: 9000, tourId,
  })]);

  // Curierul: telefon FĂRĂ permisiunea de localizare (la început).
  courier = await (await browser.newContext()).newPage();
  await courier.goto(`/livrare/${tourToken}`);
  await courier.waitForLoadState("networkidle");
  await courier.fill("input[name=name]", "Sofer Dovezi");
  await courier.fill("input[name=phone]", "0722000666");
  await courier.fill("input[name=plate]", "SV 66 DOV");
  await courier.selectOption("#vehicleType", "Frigorifică");
  await courier.fill("input[name=atp]", "ATP-666");
  await courier.fill("input[name=pin]", PICKUP);
  await courier.click("button:has-text('Confirm ridicarea')");
  await expect(courier.getByText("Alege PIN-ul tău")).toBeVisible({ timeout: 15_000 });
  await db.query(
    `update documents set data = jsonb_set(jsonb_set(data, '{courier,personalPinHash}', '"x"'), '{status}', '"in-curs"') || $2::jsonb where collection = 'tours' and id = $1`,
    [tourId, JSON.stringify({ startedAt: now, deadlineAt: new Date(Date.now() + 8 * 3600_000).toISOString() })],
  );
});
test.afterAll(async () => db?.end());

test("GC08-09: fără GPS și fără motiv → refuz; cu motiv → excepție GPS auditată", async () => {
  test.setTimeout(90_000);
  await courier.goto(`/livrare/c/${courierToken}`);
  for (let i = 1; i <= 4; i++) await courier.locator(`input[name=photo${i}]`).setInputFiles({ name: `p${i}.png`, mimeType: "image/png", buffer: PNG });
  await courier.fill("input[name=temp]", "3");
  await courier.getByRole("button", { name: "Încărcat" }).click();
  await expect(courier.getByText("Poziția GPS lipsește")).toBeVisible({ timeout: 20_000 });
  expect((await parcelRow()).loaded).toBeUndefined();

  await courier.fill("#gpsException", "Telefonul nu primește semnal GPS în curte");
  await courier.getByRole("button", { name: "Încărcat" }).click();
  await expect(courier.getByRole("heading", { name: "Predare la client" })).toBeVisible({ timeout: 20_000 });
  const p = await parcelRow();
  expect(p.loaded.evidence).toMatchObject({ gps: "exceptie", temperature: "conforma" });
  expect(p.loaded.lat).toBeUndefined();
  const ev = await db.query(`select data from documents where collection = 'tour-events' and data->>'tourId' = $1 and data->>'type' = 'exceptie-gps'`, [tourId]);
  expect(ev.rowCount).toBe(1);
});

async function deliver(temp: string, token = courierToken, gpsException?: string) {
  await courier.goto(`/livrare/c/${token}`);
  await courier.waitForLoadState("networkidle");
  await courier.locator("input[name=tempPhoto]").setInputFiles({ name: "t.png", mimeType: "image/png", buffer: PNG });
  await courier.fill("input[name=temp]", temp);
  const pad = courier.getByLabel("Semnătura clientului", { exact: true });
  await pad.scrollIntoViewIfNeeded();
  const box = (await pad.boundingBox())!;
  await courier.mouse.move(box.x + 20, box.y + 20);
  await courier.mouse.down();
  await courier.mouse.move(box.x + 120, box.y + 60, { steps: 8 });
  await courier.mouse.up();
  if (gpsException) {
    await courier.getByText("Telefonul nu dă poziția GPS?").first().click();
    await courier.fill("#gpsException", gpsException);
  }
  await courier.getByRole("button", { name: "Predat clientului" }).click();
}

test("GC08-11: temperatură neconformă la predare → incident, coletul nu se predă", async () => {
  test.setTimeout(90_000);
  await courier.context().grantPermissions(["geolocation"]);
  await courier.context().setGeolocation({ latitude: 47.6412, longitude: 26.2468, accuracy: 12 });
  await deliver("9");
  await expect(courier.getByText("NU preda coletul")).toBeVisible({ timeout: 20_000 });
  const p = await parcelRow();
  expect(p.delivered).toBeUndefined();
  expect(p.incidents).toHaveLength(1);
  expect(p.incidents[0]).toMatchObject({ status: "deschis", stage: "predare", temp: 9 });
  await courier.goto(`/livrare/c/${courierToken}`);
  await expect(courier.locator("[data-courier-incident]")).toBeVisible();
});

test("GC08-11: adminul evaluează „conform” → predarea continuă, temperatura reală rămâne", async ({ browser }) => {
  test.setTimeout(90_000);
  const a = await admin(browser);
  await a.goto(`/admin/livrari/${tourId}`);
  const inc = a.locator("[data-incident=deschis]");
  await expect(inc).toContainText("9 °C");
  await inc.locator("textarea[name=note]").fill("Evaluare veterinară telefonică: produs conform, termometru defect");
  await inc.getByRole("button", { name: "Conform după evaluare" }).click();
  await expect(a.locator("[data-incident=inchis]")).toContainText("conform după evaluare");
  await a.context().close();

  await deliver("9");
  await expect(courier.getByRole("status")).toContainText("Predat", { timeout: 20_000 });
  const p = await parcelRow();
  expect(p.delivered.evidence).toMatchObject({ gps: "valid", temperature: "neconforma" });
  expect(p.delivered.lat).toBeCloseTo(47.6412, 3);
});

test("C05: fotografiile de recepție ale clientului au locația telefonului (dovadă de rezervă)", async ({ browser }) => {
  test.setTimeout(90_000);
  const ctx = await browser.newContext({ permissions: ["geolocation"], geolocation: { latitude: 47.6415, longitude: 26.2470, accuracy: 20 } });
  const c = await ctx.newPage();
  await c.goto(`/confirmare/${clientToken}`);
  await c.waitForLoadState("networkidle");
  await expect(c.locator("[data-reception-location-note]")).toBeVisible();
  for (const id of ["packagingOk", "coldOk", "appearanceOk"]) await c.check(`#${id}`);
  for (let i = 1; i <= 4; i++) await c.locator(`input[name=photo${i}]`).setInputFiles({ name: `c${i}.png`, mimeType: "image/png", buffer: PNG });
  await c.getByRole("button", { name: /Confirm primirea/ }).click();
  await c.waitForURL(/\/evaluare\//, { timeout: 30_000 });
  const p = await parcelRow();
  expect(p.answers.location.lat).toBeCloseTo(47.6415, 3);
  await ctx.close();

  const a = await admin(browser);
  await a.goto(`/admin/livrari/${tourId}`);
  await expect(a.locator("[data-reception-location]")).toContainText("m de locul predării");
  await a.context().close();
});

test("C05: curierul fără semnal + clientul fără semnal → amândoi justifică, excepția e coroborată", async ({ browser }) => {
  test.setTimeout(120_000);
  const id2 = randomUUID();
  const cTok = randomBytes(24).toString("base64url");
  const kTok = randomBytes(24).toString("base64url");
  const now = new Date().toISOString();
  await db.query(`insert into documents (collection, id, data) values ('parcels', $1, $2)`, [id2, JSON.stringify({
    id: id2, preorderNumber: `PM9912-${id2.slice(0, 5).toUpperCase()}`, farmSlug: "gospodaria-hreniuc", lotCode: null, birds: 2, version: 1,
    clientToken: cTok, courierToken: kTok, replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2099-12-31", weightGrams: 4500, tourId,
    loaded: { at: now, temp: 3, photoIds: ["a", "b", "c", "d"], lat: 47.64, lng: 26.24, evidence: { gps: "valid", temperature: "conforma" } },
  })]);
  await db.query(`update documents set data = jsonb_set(data, '{parcelIds}', (data->'parcelIds') || $2::jsonb) where collection = 'tours' and id = $1`, [tourId, JSON.stringify([id2])]);

  await courier.context().clearPermissions();
  await deliver("3", kTok, "Zonă fără semnal, la marginea satului");
  await expect(courier.getByRole("status")).toContainText("Predat", { timeout: 20_000 });

  const c = await (await browser.newContext()).newPage(); // fără permisiunea de localizare
  await c.goto(`/confirmare/${cTok}`);
  await c.waitForLoadState("networkidle");
  await expect(c.locator("[data-no-signal]")).toBeVisible();
  for (const f of ["packagingOk", "coldOk", "appearanceOk"]) await c.check(`#${f}`);
  for (let i = 1; i <= 4; i++) await c.locator(`input[name=photo${i}]`).setInputFiles({ name: `k${i}.png`, mimeType: "image/png", buffer: PNG });
  await c.getByRole("button", { name: /Confirm primirea/ }).click();
  await expect(c.getByText("Telefonul tău nu a trimis locația")).toBeVisible({ timeout: 20_000 });
  for (let i = 1; i <= 4; i++) await c.locator(`input[name=photo${i}]`).setInputFiles({ name: `k${i}.png`, mimeType: "image/png", buffer: PNG });
  await c.fill("#noSignalReason", "Nici la mine nu e semnal, suntem la marginea satului");
  await c.getByRole("button", { name: /Confirm primirea/ }).click();
  await c.waitForURL(/\/evaluare\//, { timeout: 30_000 });
  await c.context().close();

  const row = (await db.query(`select data from documents where collection = 'parcels' and id = $1`, [id2])).rows[0].data;
  expect(row.answers.location).toBe("indisponibila");
  expect(row.answers.noSignalReason).toContain("marginea satului");
  const a = await admin(browser);
  await a.goto(`/admin/livrari/${tourId}`);
  await expect(a.locator("[data-gps-corroboration=confirmata-de-client]")).toBeVisible();
  await a.context().close();
});

test("GC08-11: client absent → incident cu foto și GPS; adminul decide „reîncearcă”; apoi predarea merge", async ({ browser }) => {
  test.setTimeout(120_000);
  const id3 = randomUUID();
  const kTok = randomBytes(24).toString("base64url");
  const now = new Date().toISOString();
  await db.query(`insert into documents (collection, id, data) values ('parcels', $1, $2)`, [id3, JSON.stringify({
    id: id3, preorderNumber: `PM9912-${id3.slice(0, 5).toUpperCase()}`, farmSlug: "gospodaria-hreniuc", lotCode: null, birds: 3, version: 1,
    clientToken: randomBytes(24).toString("base64url"), courierToken: kTok, replacedTokens: [], createdAt: now, createdBy: "test", expiresOn: "2099-12-31",
    weightGrams: 6000, tourId, loaded: { at: now, temp: 3, photoIds: ["a", "b", "c", "d"], lat: 47.64, lng: 26.24, evidence: { gps: "valid", temperature: "conforma" } },
  })]);
  await db.query(`update documents set data = jsonb_set(data, '{parcelIds}', (data->'parcelIds') || $2::jsonb) where collection = 'tours' and id = $1`, [tourId, JSON.stringify([id3])]);
  await courier.context().grantPermissions(["geolocation"]);
  await courier.context().setGeolocation({ latitude: 47.65, longitude: 26.26, accuracy: 10 });

  await courier.goto(`/livrare/c/${kTok}`);
  await courier.waitForLoadState("networkidle");
  await courier.getByText("Nu se poate preda?").click();
  const form = courier.locator("[data-problem-form]");
  await form.getByRole("button", { name: "Trimite incidentul" }).click();
  await expect(form.getByText("Alege ce s-a întâmplat")).toBeVisible({ timeout: 20_000 });
  await form.locator("#problemKind").selectOption("client-absent");
  await form.locator("#problemNote").fill("Nu răspunde la ușă și nici la telefon, am sunat de două ori");
  await form.locator("input[name=problemPhoto]").setInputFiles({ name: "usa.png", mimeType: "image/png", buffer: PNG });
  await form.getByRole("button", { name: "Trimite incidentul" }).click();
  await expect(courier.locator("[data-courier-incident]")).toContainText("client absent", { timeout: 20_000 });
  let row = (await db.query(`select data from documents where collection = 'parcels' and id = $1`, [id3])).rows[0].data;
  expect(row.delivered).toBeUndefined();
  expect(row.incidents[0]).toMatchObject({ kind: "client-absent", status: "deschis" });
  expect(row.incidents[0].lat).toBeCloseTo(47.65, 3);
  expect(row.incidents[0].photoId).toBeTruthy();

  const a = await admin(browser);
  await a.goto(`/admin/livrari/${tourId}`);
  const inc = a.locator("[data-incident=deschis]", { has: a.locator("[data-incident-kind=client-absent]") });
  await expect(inc).toContainText("nu răspunde la ușă", { ignoreCase: true });
  await inc.locator("textarea[name=note]").fill("Am vorbit cu clientul: reprogramat în aceeași tură, peste o oră");
  await inc.getByRole("button", { name: "Reîncearcă predarea" }).click();
  await expect(a.locator("[data-incident=inchis]", { has: a.locator("[data-incident-kind=client-absent]") })).toContainText("reîncearcă predarea");
  await a.context().close();

  await deliver("3", kTok);
  await expect(courier.getByRole("status")).toContainText("Predat", { timeout: 20_000 });
  row = (await db.query(`select data from documents where collection = 'parcels' and id = $1`, [id3])).rows[0].data;
  expect(row.delivered.evidence.gps).toBe("valid");
});
