import { expect, test } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import pg from "pg";

/**
 * GC-12 (CP-GC01 P5, GPS-LOG): poziția curierului se cere explicit de admin, doar în tura activă; curierul o trimite o
 * singură dată din telefon; adminul vede „proaspătă” cu ora și precizia. Fără răspuns → nicio poziție inventată.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");
let db: pg.Client;
const PICKUP = "5937";

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
});
test.afterAll(async () => db?.end());

test("GC-12: cerere autorizată → curierul trimite poziția reală → adminul o vede proaspătă", async ({ browser }) => {
  test.setTimeout(120_000);
  const id = randomUUID();
  const token = randomBytes(24).toString("base64url");
  const tour = {
    id, code: `T-${id.slice(0, 6)}`, farmSlug: "gospodaria-hreniuc", date: new Date().toISOString().slice(0, 10),
    createdBy: "test", createdAt: new Date().toISOString(), status: "planificata", parcelIds: [], durationHours: 8,
    token, pickupPin: PICKUP, failedPins: 0, locked: false, extensions: [],
  };
  await db.query(`insert into documents (collection, id, data) values ('tours', $1, $2)`, [id, JSON.stringify(tour)]);

  // Curierul se împerechează cu PIN-ul de ridicare (telefon cu localizare permisă).
  const ctx = await browser.newContext({ permissions: ["geolocation"], geolocation: { latitude: 47.6412, longitude: 26.2468, accuracy: 15 } });
  const c = await ctx.newPage();
  await c.goto(`/livrare/${token}`);
  await c.waitForLoadState("networkidle");
  await c.fill("input[name=name]", "Sofer GPS");
  await c.fill("input[name=phone]", "0722000555");
  await c.fill("input[name=plate]", "SV 55 GPS");
  await c.selectOption("#vehicleType", "Frigorifică");
  await c.fill("input[name=atp]", "ATP-555");
  await c.fill("input[name=pin]", PICKUP);
  await c.click("button:has-text('Confirm ridicarea')");
  await expect(c.getByText("Alege PIN-ul tău")).toBeVisible({ timeout: 15_000 });
  // Tura pornită (PIN personal ales, start înregistrat) direct în bază: testul privește doar poziția.
  await db.query(
    `update documents set data = jsonb_set(jsonb_set(data, '{courier,personalPinHash}', '"x"'), '{status}', '"in-curs"') || $2::jsonb where collection = 'tours' and id = $1`,
    [id, JSON.stringify({ startedAt: new Date().toISOString(), deadlineAt: new Date(Date.now() + 8 * 3600_000).toISOString() })],
  );

  const admin = await (await browser.newContext()).newPage();
  await admin.goto("/cont/autentificare?inapoi=/admin");
  await admin.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await admin.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await admin.click("button[type=submit]");
  await admin.waitForURL((u) => u.pathname === "/admin");
  await admin.goto(`/admin/livrari/${id}`);
  await expect(admin.locator("[data-courier-position]")).toHaveAttribute("data-courier-position", "indisponibil");
  await admin.getByRole("button", { name: "Cere poziția acum" }).click();
  await expect(admin.locator("[data-position-request-state]")).toHaveAttribute("data-position-request-state", "asteapta");

  await c.goto(`/livrare/${token}`);
  await expect(c.locator("[data-position-request]")).toBeVisible();
  await c.getByRole("button", { name: "Trimite poziția acum" }).click();
  await expect(c.locator("[data-position-request]")).toHaveCount(0, { timeout: 20_000 });

  await admin.reload();
  await expect(admin.locator("[data-courier-position]")).toHaveAttribute("data-courier-position", "proaspat");
  await expect(admin.locator("[data-courier-position]")).toContainText("±15 m");
  const ev = (await db.query(`select data from documents where collection = 'tour-events' and data->>'tourId' = $1 and data->>'type' = 'pozitie-cerere'`, [id])).rows[0].data;
  expect(ev.lat).toBeCloseTo(47.6412, 4);
  await ctx.close();
  await admin.context().close();
});
