import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Pasul 3 (AD11 + AD01.G): sarcini cu responsabil, termen și verificare; coada unificată de aprobări; escaladarea
 * sarcinilor restante. Adminul atribuie → managerul lucrează (motiv obligatoriu la blocare) → finalizarea ajunge în
 * Aprobări → respingere cu motiv → refacere → acceptare. Gospodarul primește sarcina gospodăriei lui.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `sarcini-${T}`;
const PW = "Parola-Sarcini-1";
const MANAGER = { id: randomUUID(), email: `manager.sarcini.${T}@test.ro`, name: `Manager Sarcini ${T}` };
const FARMER = { id: randomUUID(), email: `gospodar.sarcini.${T}@test.ro`, name: `Gospodar Sarcini ${T}` };
const LATE = randomUUID();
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
const admin = (b: Browser) => login(b, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345", "/admin");
const inFiveDays = () => `${new Date(Date.now() + 5 * 86400_000).toISOString().slice(0, 10)}T12:00`;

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
  await put("farms", FARM, { slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("users", MANAGER.id, { email: MANAGER.email, name: MANAGER.name, phone: "0722 000 808", role: "manager-local", communes: ["Test"], status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: now });
  await put("users", FARMER.id, { email: FARMER.email, name: FARMER.name, phone: "0722 000 809", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: now });
  // O sarcină urgentă restantă: escaladată „critică” fără nicio scriere (nivelul se calculează din termen).
  await put("tasks", LATE, { title: `Restantă ${T}`, description: "", category: "documente", source: "manual", priority: "urgenta", status: "activa", createdAt: now, createdBy: "test", dueAt: new Date(Date.now() - 3600_000).toISOString(), assigneeRole: "manager-local", assigneeUserId: MANAGER.id, assigneeName: MANAGER.name, requiresVerification: false, history: [] });
});
test.afterAll(async () => db?.end());

test("sarcina managerului: atribuire → lucru → verificare în Aprobări → respingere cu motiv → acceptare", async ({ browser }) => {
  test.setTimeout(120_000);
  const a = await admin(browser);
  await a.goto("/admin/sarcini#noua");
  const f = a.locator("[data-new-task]");
  await f.locator("input[name=title]").fill(`Vizită de evaluare ${T}`);
  await f.locator("select[name=assigneeRole]").selectOption("manager-local");
  await f.locator("select[name=assigneeUserId]").selectOption(MANAGER.id);
  await f.locator("select[name=farmSlug]").selectOption(FARM);
  await f.locator("input[name=dueAt]").fill(inFiveDays());
  await f.getByRole("button", { name: "Creează sarcina" }).click();
  await expect(a.getByText("Sarcina a fost creată și atribuită.")).toBeVisible();
  const taskUrl = a.url().split("?")[0];
  const id = taskUrl.split("/").at(-1)!;
  await expect(a.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "activa");

  const m = await login(browser, MANAGER.email, PW, "/cont/manager");
  await m.goto("/cont/manager/sarcini");
  const card = m.locator(`[data-task="${id}"]`);
  await expect(card).toBeVisible();
  // Escaladarea: sarcina restantă urgentă e „critică” și apare prima.
  await expect(m.locator("[data-task]").first()).toHaveAttribute("data-escalation", "2");
  await card.getByRole("button", { name: "Începe" }).click();
  await expect(m.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "in-lucru");
  await m.locator(`[data-task="${id}"]`).getByRole("button", { name: "Blochează" }).click();
  await expect(m.getByText("Scrie motivul.")).toBeVisible();
  await m.locator(`[data-task="${id}"]`).getByRole("button", { name: "Finalizează" }).click();
  await expect(m.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "in-verificare");
  // Responsabilul nu își poate accepta singur sarcina.
  await expect(m.locator(`[data-task="${id}"]`).getByRole("button", { name: "Acceptă" })).toHaveCount(0);

  await a.goto("/admin/aprobari");
  await expect(a.locator(`[data-approval="task-${id}"]`)).toContainText(`Vizită de evaluare ${T}`);
  await a.goto(taskUrl);
  await a.locator(`[data-task="${id}"] input[name=note]`).fill("Lipsește fotografia de la vizită");
  await a.locator(`[data-task="${id}"]`).getByRole("button", { name: "Respinge" }).click();
  await expect(a.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "in-lucru");

  await m.goto("/cont/manager/sarcini");
  await expect(m.locator(`[data-task="${id}"]`)).toContainText("Lipsește fotografia de la vizită");
  await m.locator(`[data-task="${id}"]`).getByRole("button", { name: "Finalizează" }).click();
  await expect(m.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "in-verificare");

  await a.goto(taskUrl);
  await a.locator(`[data-task="${id}"]`).getByRole("button", { name: "Acceptă" }).click();
  await expect(a.locator(`[data-task="${id}"]`)).toHaveAttribute("data-task-status", "finalizata");
  await expect(a.locator("[data-task-history]")).toContainText("Respinge (în verificare → în lucru) — Lipsește fotografia de la vizită");

  await a.goto("/admin/aprobari");
  await expect(a.locator(`[data-approval="task-${id}"]`)).toHaveCount(0);
  await a.goto("/admin/sarcini?stare=escaladate");
  await expect(a.locator(`[data-task="${LATE}"] [data-escalated]`)).toHaveText("escaladată · critică");
});

test("sarcina gospodăriei: o vede doar gospodarul ei; fără verificare se închide direct", async ({ browser }) => {
  const a = await admin(browser);
  await a.goto("/admin/sarcini#noua");
  const f = a.locator("[data-new-task]");
  await f.locator("input[name=title]").fill(`Încarcă autorizația ${T}`);
  await f.locator("select[name=category]").selectOption("documente");
  await f.locator("select[name=assigneeRole]").selectOption("gospodar");
  await f.locator("input[name=dueAt]").fill(inFiveDays());
  await f.locator("input[name=requiresVerification]").uncheck();
  await f.getByRole("button", { name: "Creează sarcina" }).click();
  await expect(a.getByText("O sarcină pentru gospodar cere gospodăria.")).toBeVisible();
  await a.locator("[data-new-task] input[name=title]").fill(`Încarcă autorizația ${T}`);
  await a.locator("[data-new-task] select[name=assigneeRole]").selectOption("gospodar");
  await a.locator("[data-new-task] select[name=farmSlug]").selectOption(FARM);
  await a.locator("[data-new-task] input[name=dueAt]").fill(inFiveDays());
  await a.locator("[data-new-task] input[name=requiresVerification]").uncheck();
  await a.locator("[data-new-task]").getByRole("button", { name: "Creează sarcina" }).click();
  await expect(a.getByText("Sarcina a fost creată și atribuită.")).toBeVisible();
  const id = a.url().split("?")[0].split("/").at(-1)!;

  const g = await login(browser, FARMER.email, PW, "/cont/gospodar");
  // Sarcina apare în „De făcut azi”, cu legătura spre „Sarcinile mele”.
  await expect(g.getByText(`Sarcină: Încarcă autorizația ${T}`)).toBeVisible();
  await g.goto("/cont/gospodar/sarcini");
  await g.locator(`[data-task="${id}"]`).getByRole("button", { name: "Finalizează" }).click();
  await expect(g.getByText("Sarcina a fost actualizată.")).toBeVisible();
  await expect(g.locator("[data-no-tasks]")).toBeVisible();

  // Managerul nu vede sarcina gospodăriei.
  const m = await login(browser, MANAGER.email, PW, "/cont/manager");
  await m.goto("/cont/manager/sarcini");
  await expect(m.locator(`[data-task="${id}"]`)).toHaveCount(0);
});
