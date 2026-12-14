import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Managerul local raportează din teren un incident în gospodăria din comuna lui: intră în același registru
 * (numerotat, vizibil Adminului și gospodarului). Gospodăria din afara teritoriului lui e refuzată.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const COMMUNE = `Teren ${T}`;
const FARM = `teren-${T}`;
const OTHER = `alta-${T}`;
const PW = "Parola-Teren-1";
const MANAGER = { id: randomUUID(), email: `manager.teren.${T}@test.ro`, name: `Manager Teren ${T}` };
const FARMER = { id: randomUUID(), email: `gospodar.teren.${T}@test.ro` };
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

test.beforeAll(async ({ request }) => {
  await request.get("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const now = new Date().toISOString();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  const hash = () => {
    const salt = randomBytes(16);
    return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
  };
  const farm = (slug: string, commune: string) => ({ slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("farms", FARM, farm(FARM, COMMUNE));
  await put("farms", OTHER, farm(OTHER, `Altă comună ${T}`));
  await put("users", MANAGER.id, { email: MANAGER.email, name: MANAGER.name, phone: "0722 000 828", role: "manager-local", communes: [COMMUNE], status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: now });
  await put("users", FARMER.id, { email: FARMER.email, name: `Gospodar Teren ${T}`, phone: "0722 000 829", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: now });
});
test.afterAll(async () => db?.end());

test("managerul raportează din teren un incident; gospodarul și Adminul îl văd; altă comună e refuzată", async ({ browser }) => {
  const m = await login(browser, MANAGER.email, PW, "/cont/manager");
  await m.goto(`/cont/manager/gospodarii/${FARM}#incidente`);
  const form = m.locator("[data-manager-incidente] [data-report-form]");
  await form.locator("select[name=category]").selectOption("apa");
  await form.locator("input[name=title]").fill(`Adăpătoare spartă ${T}`);
  await form.locator("textarea[name=description]").fill("La vizită, adăpătoarea din țarcul 1 curgea; puii fără apă câteva ore.");
  await form.getByRole("button", { name: "Trimite" }).click();
  await expect(m.locator("[data-ok]")).toContainText("a fost raportat");
  const row = (await db.query(`select data from documents where collection = 'farm-incidents' and data->>'farmSlug' = $1`, [FARM])).rows[0]?.data;
  expect(row.reporterRole).toBe("manager-local");
  expect(row.reportedBy).toBe(MANAGER.name);
  await expect(m.locator(`[data-manager-incidente] [data-farm-incident="${row.number}"]`)).toBeVisible();

  // Gospodarul îl vede în registrul gospodăriei lui.
  const g = await login(browser, FARMER.email, PW, "/cont/gospodar");
  await g.goto("/cont/gospodar/incidente");
  await expect(g.locator(`[data-farm-incident="${row.number}"]`)).toBeVisible();

  // Adminul îl vede în registrul central.
  const a = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345", "/admin");
  await a.goto(`/admin/incidente/${row.id}`);
  await expect(a.getByText(`Adăpătoare spartă ${T}`).first()).toBeVisible();

  // Gospodăria din altă comună nu e în teritoriul managerului.
  const res = await m.goto(`/cont/manager/gospodarii/${OTHER}`);
  expect(res?.status()).toBe(404);
});

test("managerul verifică în teren spațiul pentru furaje; capacitatea verificată ajunge la gospodărie, cu auditul", async ({ browser }) => {
  await db.query(`insert into documents (collection, id, data) values ('feed-storage', $1, $2)`, [FARM, JSON.stringify({ id: FARM, farmSlug: FARM, declaredKg: 500, shared: false })]);
  const m = await login(browser, MANAGER.email, PW, "/cont/manager");
  await m.goto(`/cont/manager/gospodarii/${FARM}#furaje`);
  const box = m.locator("[data-manager-furaje]");
  await expect(box).toContainText("500 kg");
  await expect(box.locator("[data-storage-verified]")).toHaveText("nu încă");
  await box.locator("input[name=kg]").fill("450");
  await box.getByRole("button", { name: "Confirmă verificarea" }).click();
  await expect(m.locator("[data-ok]")).toContainText("Spațiul a fost verificat.");
  await expect(m.locator("[data-storage-verified]")).toHaveAttribute("data-storage-verified", "450");
  const st = (await db.query(`select data from documents where collection = 'feed-storage' and id = $1`, [FARM])).rows[0].data;
  expect(st).toMatchObject({ declaredKg: 500, verifiedKg: 450 });
  expect(st.verifiedBy).toContain("manager-local");
  const audit = await db.query(`select 1 from audit_events where action = 'manager.furaje.verifyStorage' and result = 'ok'`);
  expect(audit.rowCount).toBeGreaterThan(0);
  await m.context().close();
});
