import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import pg from "pg";

/**
 * Pasul 6 (AD01.A + AD15): harta operațională a Adminului, din datele reale. O gospodărie cu restricție activă și lot
 * în creștere e „critică”; una cu o comandă de aprovizionare restantă e „atenție”; straturile arată doar ce e
 * relevant, cu cifra lor; filtrul pe județ; poziția exactă vs. aproximativă.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const A = `harta-a-${T}`;
const B = `harta-b-${T}`;
const C = `harta-c-${T}`;
let db: pg.Client;
const day = (d: number) => new Date(Date.now() + d * 86400_000).toISOString().slice(0, 10);

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  const farm = (slug: string, extra: object) => put("farms", slug, { slug, name: `Gospodăria ${slug}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true, ...extra });
  await farm(A, { coordinates: { lat: 47.65, lng: 26.25 } });
  await farm(B, { coordinates: { lat: 47.6, lng: 26.1 } });
  await farm(C, { county: "Neamț", village: "Test", commune: "" });
  await put("lots", `HA-${T}`, { code: `HA-${T}`, farmSlug: A, breed: "test", startDate: day(-10), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  await put("vet-restrictions", randomUUID(), { kind: "carantina", farmSlug: A, reason: "Test hartă", imposedAt: new Date().toISOString(), imposedBy: "test" });
  const sup = randomUUID();
  await put("suppliers", sup, { code: `FUR-H${T}`, name: "Furnizor hartă", kinds: ["furaje"], active: true, createdAt: new Date().toISOString(), createdBy: "test" });
  await put("purchase-orders", randomUUID(), { number: `CA-H-${T}`, farmSlug: B, supplierId: sup, supplierName: "Furnizor hartă", lines: [], expectedOn: day(-2), status: "confirmata", receptions: [], createdAt: new Date().toISOString(), createdBy: "test", history: [] });
});
test.afterAll(async () => db?.end());

test("harta operațională: starea din date reale, straturi, județ, poziție", async ({ page }) => {
  await page.goto(`/cont/autentificare?inapoi=${encodeURIComponent("/admin/harta")}`);
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin/harta");

  const a = page.locator(`[data-map-farm="${A}"]`);
  await expect(a).toHaveAttribute("data-tone", "critic");
  await expect(a).toHaveAttribute("data-position", "exacta");
  await expect(a.locator("[data-reasons]")).toContainText("1 restricție sanitar-veterinară activă · 1 lot în creștere (40 pui)");
  await expect(page.locator(`[data-map-farm="${B}"]`)).toHaveAttribute("data-tone", "atentie");
  await expect(page.locator(`[data-map-farm="${B}"] [data-reasons]`)).toContainText("1 comandă de aprovizionare restantă");
  // Fără coordonate, cu localitate necunoscută: aproximativ, și apare la „Poziții de completat”.
  await expect(page.locator(`[data-map-farm="${C}"]`)).toHaveAttribute("data-position", "judet");
  await expect(page.locator("[data-no-position]")).toContainText(`Gospodăria ${C}`);
  // Harta propriu-zisă (Leaflet) are puncte.
  await expect(page.locator(".leaflet-marker-icon").first()).toBeVisible();

  // Stratul „Aprovizionare”: doar B, cu numărul de comenzi deschise.
  await page.locator('[data-layer="aprovizionare"]').click();
  await expect(page).toHaveURL(/strat=aprovizionare/);
  await expect(page.locator(`[data-map-farm="${B}"] [data-badge]`)).toHaveText("1");
  await expect(page.locator(`[data-map-farm="${A}"]`)).toHaveCount(0);

  // Stratul „Incidente și restricții”: A; „Producție”: A, cu puii în creștere.
  await page.goto("/admin/harta?strat=incidente");
  await expect(page.locator(`[data-map-farm="${A}"]`)).toBeVisible();
  await expect(page.locator(`[data-map-farm="${B}"]`)).toHaveCount(0);
  await page.goto("/admin/harta?strat=productie");
  await expect(page.locator(`[data-map-farm="${A}"] [data-badge]`)).toHaveText("40");

  // Filtrul pe județ.
  await page.goto("/admin/harta");
  await page.locator("[data-county-filter] select[name=judet]").selectOption("Neamț");
  await page.locator("[data-county-filter]").getByRole("button", { name: "Arată" }).click();
  await expect(page).toHaveURL(/judet=Neam/);
  await expect(page.locator(`[data-map-farm="${C}"]`)).toBeVisible();
  await expect(page.locator(`[data-map-farm="${A}"]`)).toHaveCount(0);
});
