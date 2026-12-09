import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { join } from "node:path";
import pg from "pg";

/**
 * GC-03 (CP-GC01 P1b, GIS-01): managerul local încarcă planul DXF (Stereo70) al unei gospodării din teritoriu;
 * fișierul invalid e respins cu motivul; versiunea validă e „propusă”; adminul o aprobă → poziția gospodăriei devine
 * centrul parcelei (sursa exactă a regulii de 80 km), iar anexa citează aceeași versiune.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Plan-1";
const commune = `ComunaPlan${S}`;
const slug = `plan-${S}`;
const FIXTURE = join(process.cwd(), "src/lib/gis/fixtures/gospodarie-sintetica.dxf");
let db: pg.Client;

const hash = () => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
};
const put = (c: string, data: { id: string } & Record<string, unknown>) =>
  db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, data.id, JSON.stringify(data)]);

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await put("farms", { id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: commune, county: "Suceava", commune, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("users", { id: randomUUID(), email: `mgplan${S}@test.ro`, username: `mgplan${S}`, name: "Manager Plan", phone: "0700 000 777", role: "manager-local", status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: new Date().toISOString(), communes: [commune] });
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

test("GC-03: managerul încarcă planul; fișierul greșit e respins, cel valid devine versiune propusă", async ({ browser }) => {
  const page = await login(browser, `mgplan${S}`, PW);
  await page.goto(`/cont/manager/gospodarii/${slug}`);
  const form = page.locator("#plan form");
  await form.locator("input[type=file]").setInputFiles({ name: "gresit.dxf", mimeType: "image/vnd.dxf", buffer: Buffer.from("0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF\n") });
  await form.getByRole("button", { name: "Încarcă planul" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "parcelă" })).toContainText("exact o parcelă");

  await page.locator("#plan form input[type=file]").setInputFiles(FIXTURE);
  await page.locator("#plan form").getByRole("button", { name: "Încarcă planul" }).click();
  await expect(page.locator("[data-plan-version='1']")).toContainText("propusă");
  await expect(page.locator("[data-plan-version='1']")).toContainText("1.000 m²");
  await expect(page.locator("[data-measurement-plan='1']")).toBeVisible();
});

test("GC-03: adminul aprobă versiunea → poziția exactă a gospodăriei; anexa citează versiunea", async ({ browser }) => {
  const page = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.goto(`/admin/gospodarii/${slug}`);
  await expect(page.locator("[data-coordinates-source]")).toHaveAttribute("data-coordinates-source", "lipsa");
  const item = page.locator("[data-plan-version='1']");
  await item.getByRole("button", { name: "Aprobă versiunea" }).click();
  await expect(page.locator("[data-plan-version='1']")).toHaveAttribute("data-plan-status", "aprobata");
  await expect(page.locator("[data-coordinates-source]")).toHaveAttribute("data-coordinates-source", "dxf");
  const farm = (await db.query<{ data: { coordinates: { lat: number; lng: number } } }>(`select data from documents where collection = 'farms' and id = $1`, [slug])).rows[0].data;
  expect(Math.abs(farm.coordinates.lat - 47.6676215)).toBeLessThan(1e-6);
  expect(Math.abs(farm.coordinates.lng - 25.2463283)).toBeLessThan(1e-6);
  await page.goto(`/admin/gospodarii/${slug}/plan/1`);
  await expect(page.locator("[data-annex-version='1']")).toContainText("Țarcul 14");
  await expect(page.locator("[data-annex-version='1']")).toContainText("EPSG:3844");
});
