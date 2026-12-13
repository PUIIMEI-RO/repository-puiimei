import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Pasul 4 (AD12 + AD10): registrul central de incidente și restricțiile sanitar-veterinare.
 * Gospodarul raportează o suspiciune de boală pe lot → restricția preventivă apare singură și oprește pornirea țarcului
 * (pe server) → incidentul e în Aprobări și în registru → analiză, cauză obligatorie înainte de măsuri, măsura devine
 * sarcină → Adminul ridică restricția doar cu actul veterinar → închidere cu rezultat.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `incident-${T}`;
const LOT = `IN-2099-${T}`;
const PW = "Parola-Incident-1";
const FARMER = { id: randomUUID(), email: `gospodar.incident.${T}@test.ro` };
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

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  await put("farms", FARM, { slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("lots", LOT, { code: LOT, farmSlug: FARM, breed: "test", startDate: new Date(Date.now() + 2 * 86400_000).toISOString().slice(0, 10), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  const salt = randomBytes(16);
  await put("users", FARMER.id, { email: FARMER.email, name: `Gospodar Incident ${T}`, phone: "0722 000 810", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() });
});
test.afterAll(async () => db?.end());

test("suspiciune de boală: restricție automată → pornire oprită → analiză, cauză, măsură → ridicare cu act veterinar → închidere", async ({ browser }) => {
  test.setTimeout(150_000);
  const g = await login(browser, FARMER.email, PW, "/cont/gospodar");
  await g.goto("/cont/gospodar/incidente");
  const f = g.locator("[data-report-form]");
  await f.locator("select[name=category]").selectOption("boala-suspiciune");
  await f.locator("select[name=severity]").selectOption("critica");
  await f.locator("select[name=lotCode]").selectOption(LOT);
  await f.locator("input[name=title]").fill(`Pui apatici ${T}`);
  await f.locator("textarea[name=description]").fill("Mai mulți pui nu mănâncă și stau grămadă de ieri.");
  await f.getByRole("button", { name: "Trimite" }).click();
  await expect(g.getByText("Incidentul a fost raportat. Compania a fost anunțată.")).toBeVisible();
  await expect(g.locator("[data-farm-incident]").first()).toContainText(`Pui apatici ${T}`);
  // Restricția preventivă e activă și apare la gospodar, inclusiv în „De făcut azi”.
  await expect(g.locator("[data-farm-restrictions] [data-active=da]")).toHaveCount(1);
  await g.goto("/cont/gospodar");
  await expect(g.getByText(`Restricție sanitar-veterinară: Suspiciune de boală (preventiv) · lotul ${LOT}`)).toBeVisible();

  // Garda de pe server: pornirea țarcului e oprită de restricție.
  const form = g.locator(`[id="lot-${LOT}"] form`, { has: g.locator('button:text("Pornește țarcul")') });
  await Promise.all([g.waitForURL((u) => u.pathname === "/cont/gospodar"), form.evaluate((el) => (el as HTMLFormElement).requestSubmit())]);
  await expect(g.getByText(/Restricție sanitar-veterinară activă .* pornirea țarcurilor este oprită/)).toBeVisible();
  const starts = async () => (await db.query(`select coalesce(jsonb_array_length(data->'penStarts'), 0) n from documents where collection = 'lots' and id = $1`, [LOT])).rows[0].n;
  expect(await starts()).toBe(0);

  // Adminul: incidentul e în Aprobări și în registru.
  const a = await admin(browser);
  await a.goto("/admin/aprobari");
  const approval = a.locator("[data-approval][data-kind=incident]", { hasText: `Pui apatici ${T}` });
  await expect(approval).toBeVisible();
  await approval.getByRole("link", { name: "Decide" }).click();
  await a.waitForURL(/\/admin\/incidente\/[^/?]+$/);
  const incidentUrl = a.url().split("?")[0];
  const id = incidentUrl.split("/").at(-1)!;
  await expect(a.locator(`[data-incident="${id}"]`)).toHaveAttribute("data-incident-status", "raportat");
  await expect(a.locator("[data-incident-restrictions] [data-active=da]")).toHaveCount(1);

  const move = (name: string) => a.locator("[data-move-form]").getByRole("button", { name }).click();
  await move("Preia în analiză");
  await expect(a.locator(`[data-incident="${id}"]`)).toHaveAttribute("data-incident-status", "in-analiza");
  // Fără cauză nu se trece la măsuri.
  await move("Trece la măsuri");
  await expect(a.locator("[data-error]")).toHaveText("Scrie întâi cauza (cel puțin 5 caractere).");
  await a.locator("input[name=cause]").fill("Ventilație insuficientă în țarc, fără semne de boală infecțioasă");
  await a.getByRole("button", { name: "Salvează cauza" }).click();
  await expect(a.getByText("Cauza a fost salvată.")).toBeVisible();
  await move("Trece la măsuri");
  await expect(a.locator(`[data-incident="${id}"]`)).toHaveAttribute("data-incident-status", "masuri");

  // Măsura devine sarcina gospodarului.
  const mf = a.locator("[data-measure-form]");
  await mf.locator("input[name=text]").fill(`Reglează ventilația ${T}`);
  await mf.locator("select[name=assigneeRole]").selectOption("gospodar");
  await mf.locator("input[name=dueAt]").fill(inFiveDays());
  await mf.getByRole("button", { name: "Adaugă măsura" }).click();
  await expect(a.getByText("Măsura a fost adăugată și a devenit sarcină.")).toBeVisible();
  await expect(a.locator("[data-measure]")).toContainText(`Reglează ventilația ${T}`);
  await g.goto("/cont/gospodar/sarcini");
  await expect(g.getByText(`Reglează ventilația ${T}`).first()).toBeVisible();

  // Ridicarea cere actul veterinar.
  const lift = a.locator("[data-incident-restrictions] [data-lift-form]");
  await lift.locator("input[name=reason]").fill("Medicul veterinar a exclus boala");
  await lift.locator("input[name=document]").fill(`Nota DSV nr. ${T}`);
  await lift.getByRole("button", { name: "Ridică restricția" }).click();
  await expect(a.getByText("Restricția a fost ridicată.")).toBeVisible();
  await expect(a.locator("[data-incident-restrictions] [data-active=da]")).toHaveCount(0);

  // Închiderea cere rezultatul.
  await move("Închide");
  await expect(a.locator("[data-error]")).toHaveText("Scrie rezultatul (cel puțin 5 caractere).");
  await a.locator("[data-move-form] input[name=note]").fill("Ventilația reglată, puii s-au refăcut");
  await move("Închide");
  await expect(a.locator(`[data-incident="${id}"]`)).toHaveAttribute("data-incident-status", "inchis");
  await expect(a.locator("[data-incident-history]")).toContainText("Ventilația reglată, puii s-au refăcut");

  // Registrul central: închis nu apare implicit; apare cu „Include închise”. Restricția ridicată e în lista AD10.
  await a.goto("/admin/incidente");
  await expect(a.locator(`[data-register-row="${id}"]`)).toHaveCount(0);
  await a.goto("/admin/incidente?toate=1");
  await expect(a.locator(`[data-register-row="${id}"]`)).toHaveAttribute("data-source", "gospodarie");
  await a.goto("/admin/incidente/restrictii");
  await expect(a.locator("[data-restriction]", { hasText: LOT }).first()).toHaveAttribute("data-active", "nu");

  // Gospodarul: restricția nu mai e activă, incidentul e închis.
  await g.goto("/cont/gospodar/incidente");
  await expect(g.locator("[data-farm-restrictions]")).toHaveCount(0);
  await expect(g.locator("[data-farm-incident]").first()).toContainText("închis");
});
