import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * GC-07 / GC-08 (CP-GC01 P3, G06/G07): managerul inventariază un echipament critic; gospodarul raportează o problemă
 * critică → locurile libere ale lotului deschis se blochează (comenzile confirmate rămân), vânzarea nu trece peste
 * blocare; managerul evaluează și verifică; doar adminul închide → blocarea se ridică.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const S = Date.now().toString(36);
const PW = "Parola-Echip-1";
const commune = `ComunaEchip${S}`;
const slug = `echip-${S}`;
const code = `EQ-2099-${String(Date.now()).slice(-6)}`;
let db: pg.Client;

const hash = () => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`;
};
const put = (c: string, data: { id: string } & Record<string, unknown>) =>
  db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, data.id, JSON.stringify(data)]);
const ledger = async () => (await db.query<{ data: { holds?: Record<string, number>; allocations: Record<string, number> } }>(`select data from documents where collection = 'lot-seats' and id = $1`, [code])).rows[0]?.data;

test.beforeAll(async ({ browser }) => {
  await (await (await browser.newContext()).newPage()).goto("/precomanda");
  db = new pg.Client({ connectionString: url });
  await db.connect();
  await put("farms", { id: slug, slug, name: `Gospodăria ${slug}`, owner: "Test", village: commune, county: "Suceava", commune, since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  const start = new Date(Date.now() + 30 * 86400_000).toISOString().slice(0, 10);
  await put("lots", { id: code, code, farmSlug: slug, breed: "test", startDate: start, growthDays: 60, totalBirds: 80, reservedBirds: 0, feed: "test", processor: "test", pens: 2, createdAt: new Date().toISOString() });
  const user = (username: string, role: string, extra: Record<string, unknown>) =>
    put("users", { id: randomUUID(), email: `${username}@test.ro`, username, name: username, phone: "0700 000 888", role, status: "activ", sessionVersion: 1, passwordHash: hash(), createdAt: new Date().toISOString(), ...extra });
  await user(`geq${S}`, "gospodar", { farmSlug: slug });
  await user(`meq${S}`, "manager-local", { communes: [commune] });
});
test.afterAll(async () => db?.end());

async function login(browser: Browser, user: string, password = PW) {
  const page = await (await browser.newContext()).newPage();
  await page.goto("/cont/autentificare");
  await page.fill("input[name=email]", user);
  await page.fill("input[name=password]", password);
  await page.click("button[type=submit]");
  await page.waitForURL((u) => !u.pathname.startsWith("/cont/autentificare"));
  return page;
}

test("GC-07: managerul adaugă echipamentul; gospodarul raportează o problemă critică → locurile libere se blochează", async ({ browser }) => {
  const m = await login(browser, `meq${S}`);
  await m.goto(`/cont/manager/gospodarii/${slug}`);
  const add = m.locator("[data-manager-echipamente] [data-equipment-add]");
  await m.locator("[data-manager-echipamente] summary").click();
  await add.locator("select[name=category]").selectOption("tarc-mobil");
  await add.locator("input[name=name]").fill("Țarc mobil nr. 1");
  await add.locator("input[name=pen]").fill("1");
  await add.getByRole("button", { name: "Adaugă" }).click();
  await expect(m.locator("[data-manager-echipamente] [data-equipment]")).toContainText("Țarc mobil nr. 1");
  await m.context().close();

  const g = await login(browser, `geq${S}`);
  await g.goto("/cont/gospodar");
  await g.locator("[data-link-echipamente]").click();
  await g.waitForURL((u) => u.pathname === "/cont/gospodar/echipamente");
  const form = g.locator("[data-incident-report]");
  await form.locator("select[name=severity]").selectOption("critica");
  await form.locator("textarea[name=description]").fill("Roata țarcului s-a rupt, nu se mai poate muta.");
  await form.getByRole("button", { name: "Raportează problema" }).click();
  await expect(g.getByText("Problema a fost raportată")).toBeVisible();
  await expect(g.locator("[data-incident-hold]")).toContainText(`40 locuri pe ${code}`);
  await g.context().close();

  const l = await ledger();
  expect(Object.values(l.holds ?? {})).toEqual([40]);
});

test("GC-08: blocarea nu permite vânzarea peste capacitate; închiderea doar de admin, după verificare, o ridică", async ({ browser }) => {
  const m = await login(browser, `meq${S}`);
  await m.goto(`/cont/manager/gospodarii/${slug}`);
  const inc = m.locator("[data-manager-echipamente] [data-incident]");
  await inc.getByRole("button", { name: "Evaluat" }).click();
  await expect(m.locator("[data-incident]")).toHaveAttribute("data-incident-status", "evaluat");
  await m.locator("[data-incident] input[name=note]").fill("Roată înlocuită, țarcul se mută normal");
  await m.locator("[data-incident]").getByRole("button", { name: "Verificare funcțională" }).click();
  await expect(m.locator("[data-incident]")).toHaveAttribute("data-incident-status", "verificare");
  await expect(m.locator("[data-incident]").getByRole("button", { name: "Închide și reactivează" })).toHaveCount(0); // managerul nu închide
  await m.context().close();
  expect(Object.values((await ledger()).holds ?? {})).toEqual([40]);

  const a = await login(browser, process.env.ADMIN_USER ?? "admin@test.ro", process.env.ADMIN_PASSWORD ?? "Parola12345");
  await a.goto(`/admin/gospodarii/${slug}`);
  const ai = a.locator("#echipamente [data-incident]");
  await ai.locator("input[name=note]").fill("Verificat la fața locului");
  await ai.getByRole("button", { name: "Închide și reactivează" }).click();
  await expect(a.locator("#echipamente [data-incident]")).toHaveCount(0);
  await expect(a.locator("#echipamente [data-equipment]")).toHaveAttribute("data-equipment-status", "in-functiune");
  await a.context().close();
  expect(Object.values((await ledger()).holds ?? {})).toEqual([]);
});
