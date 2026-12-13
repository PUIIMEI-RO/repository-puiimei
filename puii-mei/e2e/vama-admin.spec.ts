import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * VAMA Admin (R1, reconcilierea AD01–AD18): paginile și acțiunile Admin cer capabilități, nu doar rolul. Profilul se
 * atribuie din MASTER; un admin cu profil restrâns e refuzat pe server și nu vede în meniu ce nu are.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Admin-1";
const hash = () => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
};
let db: pg.Client;
const opId = randomUUID();

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, ["users", opId, JSON.stringify({ id: opId, email: `vop${S}@test.ro`, username: `vop${S}`, name: "Admin operațional", phone: "0700 000 444", role: "admin", status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: new Date().toISOString() })]);
});
test.afterAll(async () => db?.end());

async function login(browser: Browser, user: string, password: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", user);
  await page.fill("input[name=password]", password);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"));
  return page;
}

test("fără profil atribuit: adminul are profilul complet (compatibilitate)", async ({ browser }) => {
  const page = await login(browser, `vop${S}`, PW);
  await page.goto("/admin/preturi");
  expect(new URL(page.url()).pathname).toBe("/admin/preturi");
  await page.context().close();
});

test("MASTER atribuie profilul „operațional” din MASTER › VAMA", async ({ browser }) => {
  const page = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.goto("/master/vama");
  const row = page.locator(`[data-admin-profil="vop${S}@test.ro"]`);
  await expect(row).toBeVisible();
  await row.locator("select[name=profile]").selectOption("operational");
  await row.getByRole("button", { name: "Atribuie profilul" }).click();
  await expect(page.getByRole("status")).toContainText("Admin operațional");
  await expect(page.locator(`[data-admin-profil="vop${S}@test.ro"]`)).toContainText("Admin operațional");
  await page.context().close();
});

test("adminul operațional: refuzat pe server la financiar / investiții / utilizatori, meniul le ascunde", async ({ browser }) => {
  const page = await login(browser, `vop${S}`, PW);
  for (const [path, cap] of [["/admin/preturi", "admin.financiar.citire"], ["/admin/investitii", "admin.investitii.citire"], ["/admin/utilizatori", "admin.utilizatori.citire"]]) {
    await page.goto(path);
    expect(new URL(page.url()).pathname, path).toBe("/admin/acces-refuzat");
    await expect(page.locator(`[data-acces-refuzat="${cap}"]`)).toBeVisible();
  }
  // Ce are în profil rămâne accesibil.
  await page.goto("/admin/loturi");
  expect(new URL(page.url()).pathname).toBe("/admin/loturi");
  for (const href of ["/admin/preturi", "/admin/investitii", "/admin/utilizatori"]) await expect(page.locator(`nav a[href="${href}"]`)).toHaveCount(0);
  await expect(page.locator(`nav a[href="/admin/loturi"]`).first()).toBeVisible();
  await page.context().close();
});

test("adminul nu își poate schimba singur profilul (MASTER › VAMA refuzat)", async ({ browser }) => {
  const page = await login(browser, `vop${S}`, PW);
  await page.goto("/master/vama");
  expect(new URL(page.url()).pathname).toBe("/admin");
  const { rows } = await db.query(`select data->>'adminProfile' as p from documents where collection = 'users' and id = $1`, [opId]);
  expect(rows[0]?.p).toBe("operational");
  await page.context().close();
});
