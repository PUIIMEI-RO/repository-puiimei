import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Sarcini generate din reguli: documentul care expiră → sarcină pentru gospodar (o singură dată, oricâte rulări);
 * documentul nou de același tip → sarcina se închide automat. Sarcinile manuale nu sunt atinse.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `reguli-${T}`;
const PW = "Parola-Reguli-1";
const FARMER = { id: randomUUID(), email: `gospodar.reguli.${T}@test.ro` };
const DOC = randomUUID();
const inDays = (n: number) => new Date(Date.now() + n * 86400_000).toISOString().slice(0, 10);
const EXP = inDays(5);
const SOURCE = `regula:doc-expira:${DOC}:${EXP}`;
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
const tasks = async () => (await db.query(`select data from documents where collection = 'tasks' and data->>'source' = $1`, [SOURCE])).rows.map((r) => r.data);

test.beforeAll(async ({ request }) => {
  await request.get("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const now = new Date().toISOString();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  const salt = randomBytes(16);
  await put("farms", FARM, { slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: `Reguli ${T}`, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("users", FARMER.id, { email: FARMER.email, name: `Gospodar Reguli ${T}`, phone: "0722 000 818", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: now });
  await put("documents", DOC, { farmSlug: FARM, category: "dsv", title: `Înregistrare DSV ${T}`, date: "2026-01-01", expiresOn: EXP, uploadedAt: "2026-01-01T08:00:00.000Z", uploadedBy: "test" });
});
test.afterAll(async () => db?.end());

test("documentul care expiră → sarcină pentru gospodar, o singură dată; documentul nou o închide automat", async ({ browser }) => {
  const a = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345", "/admin");
  await a.goto("/admin/sarcini");
  await expect(a.locator("[data-rule=doc-expira]")).toBeVisible();
  await a.locator("[data-run-rules]").click();
  await a.waitForURL(/reguli=/);
  await expect.poll(async () => (await tasks()).length).toBe(1);
  const [task] = await tasks();
  expect(task.assigneeRole).toBe("gospodar");
  expect(task.farmSlug).toBe(FARM);
  expect(task.priority).toBe("ridicata"); // 5 zile până la expirare
  expect(task.status).toBe("activa");

  // A doua rulare: nicio sarcină în plus.
  await a.goto("/admin/sarcini");
  await a.locator("[data-run-rules]").click();
  await a.waitForURL(/reguli=/);
  expect(await tasks()).toHaveLength(1);

  // Gospodarul o vede în contul lui.
  const g = await login(browser, FARMER.email, PW, "/cont/gospodar");
  await g.goto("/cont/gospodar/sarcini");
  await expect(g.locator(`[data-task="${task.id}"]`)).toBeVisible();

  // Documentul nou de același tip (expiră mai târziu) → la rulare, sarcina se închide automat.
  const NEW = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ('documents', $1, $2)`, [NEW, JSON.stringify({ id: NEW, farmSlug: FARM, category: "dsv", title: `DSV nou ${T}`, date: inDays(0), expiresOn: inDays(400), uploadedAt: new Date().toISOString(), uploadedBy: "test" })]);
  await a.goto("/admin/sarcini");
  await a.locator("[data-run-rules]").click();
  await a.waitForURL(/reguli=/);
  await expect.poll(async () => (await tasks())[0]?.status).toBe("finalizata");
  const closed = (await tasks())[0];
  expect(closed.history.at(-1).by).toBe("Sistem (regulă automată)");
});
