import { expect, test, type Browser } from "@playwright/test";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import pg from "pg";

/**
 * Pasul 5 (AD09 + ML08): aprovizionarea reală, cu regula strictă — cumpărătorul e gospodăria, ECORATE administrează.
 * Admin adaugă furnizorul și pregătește comanda pe mandat → doar gospodăria o aprobă → nu pleacă la furnizor fără
 * entitatea gospodăriei → recepție pe comandă (nu peste cantitate; furajul intră în stocul țarcului, cu lotul
 * furnizorului; neconformitatea se notează) → plata o face gospodăria → stocul și pierderile în Admin.
 */
const url = process.env.DATABASE_URL;
test.describe.configure({ mode: "serial" });
test.skip(!url, "necesită DATABASE_URL (PostgreSQL)");

const T = String(Date.now()).slice(-6);
const FARM = `aprov-${T}`;
const LOT = `AP-2099-${T}`;
const PW = "Parola-Aprov-1";
const FARMER = { id: randomUUID(), email: `gospodar.aprov.${T}@test.ro` };
const SUPPLIER = `Furaje Test ${T} SRL`;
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
const inDays = (d: number) => new Date(Date.now() + d * 86400_000).toISOString().slice(0, 10);

test.beforeAll(async () => {
  db = new pg.Client({ connectionString: url });
  await db.connect();
  const put = (c: string, id: string, d: object) => db.query(`insert into documents (collection, id, data) values ($1, $2, $3)`, [c, id, JSON.stringify({ id, ...d })]);
  await put("farms", FARM, { slug: FARM, name: `Gospodăria ${FARM}`, owner: "Test", village: "Test", county: "Suceava", commune: "Test", since: 2026, capacityPerLot: 300, shortDescription: "", description: "", practices: [], photos: [], veterinaryRegistration: "x", active: true });
  await put("lots", LOT, { code: LOT, farmSlug: FARM, breed: "test", startDate: inDays(5), growthDays: 60, totalBirds: 40, reservedBirds: 40, feed: "test", processor: "test", pens: 1, closed: true, createdAt: new Date().toISOString() });
  const salt = randomBytes(16);
  await put("users", FARMER.id, { email: FARMER.email, name: `Gospodar Aprov ${T}`, phone: "0722 000 811", role: "gospodar", farmSlug: FARM, status: "activ", sessionVersion: 1, passwordHash: `scrypt$${salt.toString("base64url")}$${scryptSync(PW, salt, 64).toString("base64url")}`, createdAt: new Date().toISOString() });
});
test.afterAll(async () => db?.end());

test("comandă pe mandat: aprobată de gospodărie, pe numele ei, recepție în stocul țarcului, plătită de gospodărie", async ({ browser }) => {
  test.setTimeout(150_000);
  const a = await admin(browser);

  // Furnizorul, în registrul central.
  await a.goto("/admin/aprovizionare/furnizori");
  const sf = a.locator('[data-supplier-form="nou"]');
  await sf.locator("input[name=name]").fill(SUPPLIER);
  await sf.locator("input[name=kinds][value=furaje]").check();
  await sf.locator("input[name=kinds][value=materiale]").check();
  await sf.locator("input[name=county]").fill("Suceava");
  await sf.getByRole("button", { name: "Adaugă furnizorul" }).click();
  await expect(a.getByText("Furnizorul a fost adăugat.")).toBeVisible();
  const supplier = a.locator("[data-supplier]", { hasText: SUPPLIER });
  await expect(supplier).toContainText(/FUR-\d{4}/);

  // Comanda pe mandat: furaje pentru lot + materiale.
  await a.goto("/admin/aprovizionare#noua");
  const f = a.locator("[data-po-form]");
  await f.locator("select[name=farmSlug]").selectOption(FARM);
  await f.locator("select[name=lotCode]").selectOption(LOT);
  await f.locator("select[name=supplierId]").selectOption({ label: (await f.locator("select[name=supplierId] option", { hasText: SUPPLIER }).textContent())! });
  await f.locator("input[name=expectedOn]").fill(inDays(3));
  await f.locator("select[name=line-0-kind]").selectOption("furaje");
  await f.locator("select[name=line-0-phase]").selectOption("starter");
  await f.locator("input[name=line-0-desc]").fill("Furaj starter granulat");
  await f.locator("input[name=line-0-qty]").fill("48");
  await f.locator("input[name=line-0-price]").fill("3,50");
  await f.locator("select[name=line-1-kind]").selectOption("materiale");
  await f.locator("input[name=line-1-desc]").fill("Baloți paie");
  await f.locator("input[name=line-1-qty]").fill("4");
  await f.getByRole("button", { name: "Pregătește comanda" }).click();
  await expect(a.getByText("Comanda a fost pregătită; gospodăria o aprobă.")).toBeVisible();
  const poUrl = a.url().split("?")[0];
  const po = a.locator("[data-po]");
  const number = (await po.getAttribute("data-po"))!;
  expect(number).toMatch(/^CA-\d{4}-\d{5}$/);
  await expect(po).toHaveAttribute("data-po-status", "ciorna");
  await expect(po.locator("[data-payment-rule]")).toContainText("ECORATE nu încasează și nu plătește");
  // Compania nu poate aproba în locul gospodăriei.
  await expect(po.getByRole("button", { name: "Aprobă comanda" })).toHaveCount(0);

  // Gospodăria vede comanda în „De făcut azi” și o aprobă.
  const g = await login(browser, FARMER.email, PW, "/cont/gospodar");
  await expect(g.getByText(`Comandă de aprobat: ${number}`)).toBeVisible();
  await g.goto("/cont/gospodar/furaje#comenzi");
  const gpo = g.locator(`[data-po="${number}"]`);
  await gpo.getByRole("button", { name: "Aprobă comanda" }).click();
  await expect(g.locator(`[data-po="${number}"]`)).toHaveAttribute("data-po-status", "aprobata");

  // În Aprobări, de trimis furnizorului; fără entitatea gospodăriei nu pleacă.
  await a.goto("/admin/aprobari");
  await expect(a.locator("[data-approval][data-kind=aprovizionare]", { hasText: number })).toBeVisible();
  await a.goto(poUrl);
  await a.locator("[data-po-move]").getByRole("button", { name: "Furnizorul a confirmat" }).click();
  await expect(a.locator("[data-error]")).toContainText("cumpărătorul e gospodăria");
  await db.query(`insert into documents (collection, id, data) values ('farm-fiscal', $1, $2)`, [FARM, JSON.stringify({ id: FARM, legalName: `Gospodăria Test ${T} II`, cui: "RO18547290", address: "Sat Test nr. 1, Suceava" })]);
  await a.goto(poUrl);
  await a.locator("[data-po-move]").getByRole("button", { name: "Furnizorul a confirmat" }).click();
  await expect(a.locator("[data-po]")).toHaveAttribute("data-po-status", "confirmata");
  await expect(a.locator("[data-payment-rule]")).toContainText(`Gospodăria Test ${T} II (CUI RO18547290)`);

  // Recepția la gospodărie: nu peste cantitatea comandată; furajul intră în țarc, cu lotul furnizorului.
  await g.goto("/cont/gospodar/furaje#comenzi");
  const rf = g.locator(`[data-po="${number}"] [data-po-receive]`);
  await rf.locator("input[name=quantity]").fill("60");
  await rf.locator("select[name=pen]").selectOption("1");
  await rf.locator("input[name=supplierLot]").fill(`FL-${T}`);
  await rf.getByRole("button", { name: "Înregistrează recepția" }).click();
  await expect(g.getByText(/cel mult 48 kg/)).toBeVisible();
  await rf.locator("input[name=quantity]").fill("48");
  await rf.locator("select[name=pen]").selectOption("1");
  await rf.locator("input[name=supplierLot]").fill(`FL-${T}`);
  await rf.getByRole("button", { name: "Înregistrează recepția" }).click();
  await expect(g.getByText("Recepția a fost înregistrată.")).toBeVisible();
  const rec = await db.query(`select data from documents where collection = 'feed-receptions' and data->>'lotCode' = $1`, [LOT]);
  expect(rec.rows.map((r) => r.data)).toEqual([expect.objectContaining({ pen: 1, phase: "starter", grams: 48000, feedLot: `FL-${T}`, supplier: SUPPLIER, poNumber: number })]);
  await expect(g.locator(`[data-feed-lot="${LOT}"]`)).toBeVisible();

  // A doua linie, cu o neconformitate; comanda devine recepționată integral.
  const rf2 = g.locator(`[data-po="${number}"] [data-po-receive]`);
  await rf2.locator("input[name=quantity]").fill("4");
  await rf2.locator("input[name=nonconformity]").fill("Un balot ud, păstrat separat");
  await rf2.getByRole("button", { name: "Înregistrează recepția" }).click();
  await expect(g.locator(`[data-po="${number}"]`)).toHaveAttribute("data-po-status", "receptionata");

  // Materialele recepționate intră în stocul gospodăriei; ieșirile nu pot trece sub zero.
  await g.goto("/cont/gospodar/furaje#stoc");
  await expect(g.locator("[data-supply-stock] [data-supply=materiale]")).toHaveAttribute("data-stock", "4");
  const sfm = g.locator("[data-supply-form]");
  await sfm.locator("select[name=item]").selectOption("materiale");
  await sfm.locator("input[name=quantity]").fill("5");
  await sfm.getByRole("button", { name: "Notează" }).click();
  await expect(g.getByText(/În stoc sunt doar 4 buc/)).toBeVisible();
  await g.locator("[data-supply-form] select[name=item]").selectOption("materiale");
  await g.locator("[data-supply-form] input[name=quantity]").fill("3");
  await g.locator("[data-supply-form]").getByRole("button", { name: "Notează" }).click();
  await expect(g.getByText("Mișcarea a fost înregistrată.")).toBeVisible();
  await expect(g.locator("[data-supply-stock] [data-supply=materiale]")).toHaveAttribute("data-stock", "1");
  await a.goto("/admin/aprovizionare");
  await expect(a.locator(`[data-supply-farm="${FARM}"] [data-supply=materiale]`)).toHaveAttribute("data-stock", "1");

  // Plata o face gospodăria, din contul ei; se notează doar referința.
  const pay = g.locator(`[data-po="${number}"] [data-po-paid-form]`);
  await pay.locator("input[name=date]").fill(inDays(0));
  await pay.locator("input[name=reference]").fill(`OP ${T}`);
  await pay.getByRole("button", { name: "Notează plata gospodăriei" }).click();
  await expect(g.getByText("Plata a fost notată.")).toBeVisible();

  // O pierdere de furaj, cu motivul ei.
  await g.goto("/cont/gospodar/furaje");
  const mv = g.locator(`[data-feed-lot="${LOT}"]`);
  await mv.getByText("Consum sau pierdere").click();
  const mf = mv.locator("[data-movement-form]");
  await mf.locator("select[name=kind]").selectOption("pierdere");
  await mf.locator("input[name=kg]").fill("2");
  await mf.getByRole("button", { name: "Înregistrează" }).click();
  await expect(g.getByText("Alege motivul pierderii.")).toBeVisible();
  await g.locator(`[data-feed-lot="${LOT}"]`).getByText("Consum sau pierdere").click();
  const mf2 = g.locator(`[data-feed-lot="${LOT}"] [data-movement-form]`);
  await mf2.locator("select[name=kind]").selectOption("pierdere");
  await mf2.locator("select[name=lossKind]").selectOption("deteriorat");
  await mf2.locator("input[name=kg]").fill("2");
  await mf2.getByRole("button", { name: "Înregistrează" }).click();
  await expect(g.getByText("Mișcarea a fost înregistrată.")).toBeVisible();

  // Admin: stocul live pe lot, pierderile pe motiv, comanda în filtrul neconformităților.
  await a.goto("/admin/aprovizionare");
  await expect(a.locator(`[data-stock-lot="${LOT}"] [data-stock]`)).toHaveText("46 kg");
  await expect(a.locator("[data-feed-losses]")).toContainText(`${LOT}: 2 kg — Deteriorat / mucegăit (aruncat)`);
  await a.goto("/admin/aprovizionare?stare=neconforme");
  await expect(a.locator(`[data-po-row="${number}"]`)).toBeVisible();
  await a.goto(poUrl);
  await expect(a.locator("[data-po-paid]")).toContainText(`OP ${T}`);
  await expect(a.locator("[data-nonconformity]")).toContainText("Un balot ud");
});
