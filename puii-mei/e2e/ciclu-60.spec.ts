import { expect, test } from "@playwright/test";
import { randomBytes, randomUUID } from "node:crypto";
import pg from "pg";

/**
 * CP-PROD-APR-20261211 (GL-PROD-001): politica implicită de 60 de zile, fără modificări retroactive.
 * Loturile neîncepute cu durata veche apar în inventar; cel fără rezervări se migrează explicit (cu confirmare și
 * audit); cel cu rezervări nu (modificare de contract); un lot început nu apare deloc.
 */
const url = process.env.DATABASE_URL;
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

test("GL-PROD-001: inventarul loturilor neîncepute de 70 de zile și migrarea explicită, cu audit", async ({ page }) => {
  const db = new pg.Client({ connectionString: url });
  await db.connect();
  const T = String(Date.now()).slice(-6);
  const farm = `ciclu-${T}`;
  const day = (n: number) => new Date(Date.now() + n * 86400_000).toISOString().slice(0, 10);
  const free = `C70-L-${T}`;
  const booked = `C70-R-${T}`;
  const started = `C70-S-${T}`;
  const put = (c: string, id: string, d: unknown) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify(d)]);
  await put("farms", farm, { id: farm, slug: farm, name: `Gospodăria ${farm}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  for (const [code, start] of [[free, day(30)], [booked, day(31)], [started, day(-5)]] as const) {
    await put("lots", code, { id: code, code, farmSlug: farm, breed: "test", startDate: start, growthDays: 70, totalBirds: 40, reservedBirds: 0, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  }
  const oid = randomUUID();
  await put("preorders", oid, { id: oid, number: `PMCY-${T}`, createdAt: new Date().toISOString(), status: "alocata-lot", lotCode: booked, birds: 10, zoneId: "suceava", trackingToken: randomBytes(16).toString("hex"), estimate: { birds: 10, avgWeightKg: 2, pricePerKg: 30, estimatedKg: 20, productValue: 600, deliveryFee: 0, total: 600 }, customer: { name: "C", phone: "0700000000", email: `cy${T}@test.ro` } });

  await page.goto("/cont/autentificare?inapoi=/admin/loturi");
  await page.fill("input[name=email]", process.env.ADMIN_USER ?? "admin@test.ro");
  await page.fill("input[name=password]", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await page.click("button[type=submit]");
  await page.waitForURL((u) => u.pathname === "/admin/loturi");

  const inv = page.locator("[data-legacy-lots]");
  await expect(inv.locator(`[data-legacy-lot="${free}"]`)).toHaveAttribute("data-migratable", "da");
  await expect(inv.locator(`[data-legacy-lot="${booked}"]`)).toHaveAttribute("data-migratable", "nu");
  await expect(inv.locator(`[data-legacy-lot="${booked}"]`)).toContainText("modificare de contract");
  await expect(inv.locator(`[data-legacy-lot="${started}"]`)).toHaveCount(0);

  const row = inv.locator(`[data-legacy-lot="${free}"]`);
  await row.locator("input[name=confirm]").fill("gresit");
  await row.getByRole("button", { name: /Trece la 60/ }).click();
  await expect(page.getByText("Scrie codul lotului pentru confirmare.")).toBeVisible();
  await page.locator(`[data-legacy-lot="${free}"] input[name=confirm]`).fill(free);
  await page.locator(`[data-legacy-lot="${free}"]`).getByRole("button", { name: /Trece la 60/ }).click();
  await expect(page.getByRole("status").filter({ hasText: `Lotul ${free} trece de la 70 la 60 de zile.` })).toBeVisible();

  const g = async (code: string) => (await db.query(`select data->>'growthDays' g from documents where collection = 'lots' and id = $1`, [code])).rows[0].g;
  expect(await g(free)).toBe("60");
  expect(await g(booked), "cu rezervări: neschimbat").toBe("70");
  expect(await g(started), "început: neschimbat").toBe("70");
  const audit = await db.query(`select result from audit_events where action = 'admin.loturi.migrateCycle' and resource_id = $1`, [free]);
  expect(audit.rows.map((r) => r.result)).toContain("ok");
  await db.end();
});
