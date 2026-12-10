import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";
import { completeOtp } from "./otp";

/**
 * GC08-19 (CP-GC08 P8): teste negative pe suprafețele noi C07 / C08 — rol, titular, câmp manipulat, rută directă.
 * - anonim / client / gospodar nu intră în paginile Admin (Comunicări, Cereri de cont) și nu exportă date;
 * - un client nu poate închide sesiunea altui client, nici modificând câmpul ascuns `sid` din formular;
 * - exportul conține doar datele titularului.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Negativ-19";
let db: pg.Client;
const users: Record<"x" | "y" | "g", { id: string; email: string }> = {
  x: { id: randomUUID(), email: `neg.x.${S}@test.ro` },
  y: { id: randomUUID(), email: `neg.y.${S}@test.ro` },
  g: { id: randomUUID(), email: `neg.g.${S}@test.ro` },
};
const hash = () => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
};

async function login(browser: Browser, who: "x" | "y" | "g", to: string) {
  const page = await (await browser.newContext()).newPage();
  await page.goto(`/cont/autentificare?inapoi=${encodeURIComponent(to)}`);
  await page.fill("input[name=email]", users[who].email);
  await page.fill("input[name=password]", PW);
  await page.click("button[type=submit]");
  if (who !== "g") await completeOtp(page, users[who].email);
  await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"));
  return page;
}

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const f = `neg-${S}`;
  await db.query(`insert into documents (collection, id, data) values ('farms', $1, $2)`, [f, JSON.stringify({ id: f, slug: f, name: `Gospodăria ${f}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true })]);
  for (const [k, u] of Object.entries(users)) {
    await db.query(`insert into documents (collection, id, data) values ('users', $1, $2)`, [
      u.id,
      JSON.stringify({ id: u.id, email: u.email, name: `Neg ${k}`, phone: "0722 000 019", role: k === "g" ? "gospodar" : "client", ...(k === "g" ? { farmSlug: `neg-${S}` } : {}), status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: new Date().toISOString() }),
    ]);
  }
});
test.afterAll(async () => db?.end());

test("GC08-19: anonim, client și gospodar nu intră în Comunicări / Cereri de cont; exportul anonim e refuzat", async ({ browser, request }) => {
  for (const path of ["/admin/comunicari", "/admin/cereri-cont", "/cont/client/setari"]) {
    const anon = await (await browser.newContext()).newPage();
    await anon.goto(path);
    expect(new URL(anon.url()).pathname, `anonim → ${path}`).not.toBe(path);
    await anon.context().close();
  }
  const x = await login(browser, "x", "/cont/client/setari");
  for (const path of ["/admin/comunicari", "/admin/cereri-cont"]) {
    await x.goto(path);
    expect(new URL(x.url()).pathname, `client → ${path}`).not.toBe(path);
  }
  const g = await login(browser, "g", "/cont/gospodar");
  for (const path of ["/admin/comunicari", "/admin/cereri-cont", "/cont/client/setari"]) {
    await g.goto(path);
    expect(new URL(g.url()).pathname, `gospodar → ${path}`).not.toBe(path);
  }
  // Anonim: proxy-ul trimite la autentificare (3xx) sau ruta refuză (401); niciodată un fișier de date.
  const res = await request.post("/cont/client/setari/export", { form: { password: PW }, maxRedirects: 0 });
  expect([301, 302, 303, 307, 308, 401]).toContain(res.status());
  expect(res.headers()["content-disposition"] ?? "").not.toContain("attachment");
  await x.context().close();
  await g.context().close();
});

test("GC08-19: clientul Y nu poate închide sesiunea clientului X, nici cu `sid` manipulat în formular", async ({ browser }) => {
  const x = await login(browser, "x", "/cont/client/setari");
  const xSid = (await db.query(`select id from documents where collection = 'auth-sessions' and data->>'userId' = $1 and data->>'revokedAt' is null order by data->>'createdAt' desc limit 1`, [users.x.id])).rows[0].id;
  // Y are două sesiuni, ca să existe butonul „Închide” pentru cealaltă.
  await login(browser, "y", "/cont/client/setari");
  const y = await login(browser, "y", "/cont/client/setari");
  const form = y.locator('[data-session="alta"] form').first();
  await form.locator("input[name=sid]").evaluate((el, sid) => ((el as HTMLInputElement).value = sid), xSid);
  await form.getByRole("button", { name: "Închide" }).click();
  await expect(y.getByText("Sesiunea nu mai era activă.")).toBeVisible();
  const xs = (await db.query(`select data from documents where collection = 'auth-sessions' and id = $1`, [xSid])).rows[0].data;
  expect(xs.revokedAt, "sesiunea lui X rămâne activă").toBeUndefined();
  await x.goto("/cont/client");
  expect(new URL(x.url()).pathname).toBe("/cont/client");

  // Exportul lui Y nu conține nimic din X.
  await y.goto("/cont/client/setari");
  const exp = y.locator("[data-export]");
  await exp.locator("input[name=password]").fill(PW);
  const [download] = await Promise.all([y.waitForEvent("download"), exp.getByRole("button", { name: "Descarcă datele mele" }).click()]);
  const text = Buffer.concat(await (await download.createReadStream()).toArray()).toString("utf8");
  expect(text).toContain(users.y.email);
  expect(text).not.toContain(users.x.email);
  expect(text).not.toContain(xSid);
});
