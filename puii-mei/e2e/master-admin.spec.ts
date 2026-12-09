import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * GC-01 (CP-GC01, P0 SEC): MASTER ≠ Admin. Un administrator obișnuit (cont din baza de date, fără drept MASTER
 * explicit) gestionează business-ul, dar nu intră în consola MASTER, nu vede legătura spre ea, nu creează alți
 * administratori și nu are DEMO / ștergerea datelor. Adminul din mediu (fondatorul) rămâne MASTER.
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

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const id = randomUUID();
  await db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, ["users", id, JSON.stringify({ id, email: `adm${S}@test.ro`, username: `adm${S}`, name: "Admin obișnuit", phone: "0700 000 333", role: "admin", status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: new Date().toISOString() })]);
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

test("GC-01: adminul obișnuit nu intră în MASTER (pagini directe refuzate pe server)", async ({ browser }) => {
  const page = await login(browser, `adm${S}`, PW);
  await page.goto("/admin");
  await expect(page.locator("[data-master-link]")).toHaveCount(0);
  for (const path of ["/master", "/master/vama", "/master/demo", "/master/audit", "/master/docs", "/master/control"]) {
    await page.goto(path);
    expect(new URL(page.url()).pathname, path).toBe("/admin");
  }
  await page.context().close();
});

test("GC-01: adminul obișnuit nu poate crea administratori și nu are DEMO / ștergerea datelor", async ({ browser }) => {
  const page = await login(browser, `adm${S}`, PW);
  await page.goto("/admin/utilizatori");
  await expect(page.locator("select#role option[value=admin]")).toHaveCount(0);
  await expect(page.locator("select#role option[value=gospodar]")).toHaveCount(1);
  await expect(page.getByText("Scrie STERG")).toHaveCount(0);
  await page.context().close();
});

test("GC-01: adminul din mediu (fondatorul) rămâne MASTER", async ({ browser }) => {
  const page = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.goto("/admin");
  await expect(page.locator("[data-master-link]")).toHaveCount(1);
  await page.goto("/master/vama");
  expect(new URL(page.url()).pathname).toBe("/master/vama");
  await page.goto("/admin/utilizatori");
  await expect(page.locator("select#role option[value=admin]")).toHaveCount(1);
  await page.context().close();
});
