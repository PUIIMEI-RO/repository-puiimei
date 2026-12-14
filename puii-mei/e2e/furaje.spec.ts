import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * CP-PROD-APR-20261211 · GL-APR-001: aprovizionarea integrală cu furaje pe țarc.
 * Gospodarul declară spațiul și vede necesarul exact (40 pui × 8,65 kg = 346 kg, cu fereastra de sacrificare, fără rezervă) → MASTER aprobă schema →
 * pornirea țarcului e blocată (recepție lipsă, spațiu neverificat) → recepție pe fiecare fază, cu lotul de furaj →
 * consum notat separat → Adminul verifică spațiul → țarcul pornește. La final, schema revine la „propusă”.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `furaj-${T}`;
const LOT = `FJ-2099-${T}`;
const EMAIL = `gospodar.furaj.${T}@test.ro`;
const PW = "Parola-Gospodar-F1";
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
const admin = (b: Browser, to: string) => login(b, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345", to);

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const put = (c: string, id: string, d: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify(d)]);
  await put("farms", FARM, { id: FARM, slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("lots", LOT, { id: LOT, code: LOT, farmSlug: FARM, breed: "test", startDate: new Date(Date.now() + 2 * 86400_000).toISOString().slice(0, 10), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  // 45 de pui de o zi intrați în stoc prin recepția unei comenzi; la pornirea țarcului ies automat cei 40 așezați.
  const sm = randomUUID();
  await put("supply-movements", sm, { id: sm, farmSlug: FARM, item: "pui", kind: "intrare", quantity: 45, poNumber: "CA-2026-99999", supplierLot: `PUI-${T}`, at: new Date().toISOString(), by: "test" });
  const salt = randomBytes(16);
  const id = randomUUID();
  await put("users", id, { id, email: EMAIL, name: "Gospodar Furaje", phone: "0722 000 606", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() });
});
test.afterAll(async () => {
  // Schema revine la „propusă”, ca celelalte teste să nu fie blocate de gărzile pornirii.
  await db?.query(`update documents set data = data || '{"status": "propusă"}' where collection = 'feed-schemas' and id = 'curenta'`).catch(() => undefined);
  await db?.end();
});

test("GL-APR-001: necesar exact pe țarc → schemă aprobată → pornire blocată → recepție integrală + spațiu verificat → pornire", async ({ browser }) => {
  test.setTimeout(150_000);
  const g = await login(browser, EMAIL, PW, "/cont/gospodar");
  await g.goto("/cont/gospodar/furaje");
  const lot = g.locator(`[data-feed-lot="${LOT}"]`);
  await expect(lot).toContainText("necesar integral 346 kg");
  await expect(lot.locator('[data-feed-pen="1"]')).toHaveAttribute("data-feed-complete", "nu");
  const st = g.locator("[data-feed-storage]");
  await st.locator("input[name=kg]").fill("350");
  await st.getByRole("button", { name: "Declară" }).click();
  await expect(g.getByText("Spațiul a fost declarat; așteaptă verificarea.")).toBeVisible();

  const m = await admin(browser, "/admin");
  await m.goto("/master/furaje");
  await expect(m.locator("[data-schema-status]")).toHaveAttribute("data-schema-status", /propus/);
  // Fereastra de sacrificare (fondator, 13.12.2026) e configurată în MASTER și inclusă în necesar.
  await expect(m.locator("[data-window-days]")).toHaveAttribute("data-window-days", "5");
  await expect(m.locator("[data-schema-status]")).toContainText("65 de zile");
  await m.locator("[data-approve-form] input[name=note]").fill("Test E2E: validare sintetică");
  await m.getByRole("button", { name: "Aprobă schema" }).click();
  await expect(m.locator("[data-schema-status]")).toHaveAttribute("data-schema-status", "aprobată");

  // Pornirea e blocată: lipsesc furajele și spațiul nu e verificat.
  const start = async () => {
    await g.goto("/cont/gospodar");
    // Formularul „Pornește țarcul” e în rândul lotului (pliat în pagină); îl trimitem direct, ca butonul.
    const form = g.locator(`[id="lot-${LOT}"] form`, { has: g.locator('button:text("Pornește țarcul")') });
    await Promise.all([g.waitForURL((u) => u.pathname === "/cont/gospodar"), form.evaluate((f) => (f as HTMLFormElement).requestSubmit())]);
    await g.waitForLoadState("networkidle");
  };
  await start();
  await expect(g.getByText(/Țarcul 1 nu poate porni: .*lipsesc.*nu e verificat/)).toBeVisible();
  const starts = async () => (await db.query(`select coalesce(jsonb_array_length(data->'penStarts'), 0) n from documents where collection = 'lots' and id = $1`, [LOT])).rows[0].n;
  expect(await starts()).toBe(0);

  // Recepție integrală pe fiecare fază, cu lotul de furaj (trasabilitate).
  for (const [phase, kg] of [["starter", "48"], ["crestere", "112"], ["finisare", "140"], ["fereastra", "46"]] as const) {
    await g.goto("/cont/gospodar/furaje");
    const f = g.locator(`[data-feed-lot="${LOT}"]`);
    await f.getByText("Recepție furaje").click();
    const form = f.locator("[data-reception-form]");
    await form.locator("select[name=phase]").selectOption(phase);
    await form.locator("input[name=kg]").fill(kg);
    await form.locator("input[name=feedLot]").fill(`FL-${phase}-${T}`);
    await form.locator("input[name=supplier]").fill("Furnizor Test");
    await form.getByRole("button", { name: "Înregistrează recepția" }).click();
    await expect(g.getByText("Recepția a fost înregistrată.")).toBeVisible();
  }
  await expect(g.locator(`[data-feed-lot="${LOT}"] [data-feed-pen="1"]`)).toHaveAttribute("data-feed-complete", "da");
  const rec = (await db.query(`select data from documents where collection = 'feed-receptions' and data->>'lotCode' = $1`, [LOT])).rows.map((r) => r.data);
  expect(rec.map((r) => r.grams).sort((a, b) => a - b)).toEqual([46_000, 48_000, 112_000, 140_000]);
  expect(rec.every((r) => r.feedLot.startsWith("FL-") && r.pen === 1)).toBe(true);

  // Consumul se notează separat; mai mult decât stocul e refuzat.
  const mv = g.locator(`[data-feed-lot="${LOT}"]`);
  await mv.getByText("Consum sau pierdere").click();
  await mv.locator("[data-movement-form] input[name=kg]").fill("999");
  await mv.locator("[data-movement-form]").getByRole("button", { name: "Înregistrează" }).click();
  await expect(g.getByText("Cantitatea depășește stocul țarcului.")).toBeVisible();

  // Încă blocat: spațiul nu e verificat.
  await start();
  await expect(g.getByText(/nu e verificat/)).toBeVisible();

  await m.goto("/admin/furaje");
  const row = m.locator(`[data-storage-farm="${FARM}"]`);
  await row.locator("input[name=kg]").fill("350");
  await row.getByRole("button", { name: "Verifică" }).click();
  await expect(m.getByText("Spațiul a fost verificat.")).toBeVisible();

  await start();
  await expect.poll(starts, { timeout: 15_000 }).toBe(1);
  const used = (await db.query(`select data from documents where collection = 'supply-movements' and data->>'farmSlug' = $1 and data->>'kind' = 'folosire'`, [FARM])).rows.map((r) => r.data);
  expect(used).toEqual([expect.objectContaining({ item: "pui", quantity: 40, lotCode: LOT, pen: 1 })]);
  await g.goto("/cont/gospodar/furaje#stoc");
  await expect(g.locator("[data-supply-stock] [data-supply=pui]")).toHaveAttribute("data-stock", "5");
  const audit = await db.query(`select action from audit_events where action in ('master.furaje.approveSchema', 'household.furaje.reception', 'admin.furaje.verifyStorage') and result = 'ok'`);
  expect(new Set(audit.rows.map((r) => r.action)).size).toBe(3);
});
