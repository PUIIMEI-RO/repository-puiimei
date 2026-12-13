import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { ADMIN_CAPS, ADMIN_NAV_CAPS, ADMIN_PROFILES, ALL_ADMIN_CAPS, adminCapsOf, type AdminCap } from "./admin-caps.ts";
import { decideAdminCap } from "./librarian.ts";

const ADMIN_DIR = new URL("../../app/(panou)/admin/", import.meta.url).pathname;
const GOSP_DIR = new URL("../../app/(panou)/cont/gospodar/", import.meta.url).pathname;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(ADMIN_DIR).filter((f) => /\.(ts|tsx)$/.test(f));
const capsIn = (src: string) => [...src.matchAll(/(?:requireAdmin(?:Page|Cap)\(|\{ admin: )"([^"]+)"/g)].map((m) => m[1]);

test("MASTER are toate capabilitățile; alte roluri niciuna", () => {
  assert.equal(adminCapsOf({ role: "admin", master: true, adminProfile: "citire" }).size, ALL_ADMIN_CAPS.length);
  for (const role of ["gospodar", "client", "manager-local", "manager-zonal", "investitor"]) assert.equal(adminCapsOf({ role }).size, 0, role);
});

test("admin fără profil = „complet” (compatibilitate); profil necunoscut = implicit refuz", () => {
  assert.equal(adminCapsOf({ role: "admin" }).size, ALL_ADMIN_CAPS.length);
  assert.equal(adminCapsOf({ role: "admin", adminProfile: null }).size, ALL_ADMIN_CAPS.length);
  assert.equal(adminCapsOf({ role: "admin", adminProfile: "inexistent" }).size, 0);
  assert.equal(adminCapsOf({ role: "admin", adminProfile: "__proto__" }).size, 0);
});

test("profilurile: operațional fără financiar/investiții/utilizatori; citire fără nicio scriere", () => {
  const op = adminCapsOf({ role: "admin", adminProfile: "operational" });
  assert.ok(op.has("admin.loturi.scriere") && op.has("admin.panou"));
  for (const c of ["admin.financiar.citire", "admin.financiar.iban", "admin.investitii.scriere", "admin.utilizatori.scriere"] as AdminCap[]) assert.ok(!op.has(c), c);
  const ro = adminCapsOf({ role: "admin", adminProfile: "citire" });
  assert.ok([...ro].every((c) => ADMIN_CAPS[c].ops === "citire"));
  assert.ok(ro.has("admin.panou"));
  for (const p of Object.values(ADMIN_PROFILES)) assert.ok((p.caps as readonly string[]).includes("admin.panou"), p.label);
});

test("Librarian: decideAdminCap refuză implicit", () => {
  const ro = adminCapsOf({ role: "admin", adminProfile: "citire" });
  assert.deepEqual(decideAdminCap(ro, "admin.comenzi.citire"), { allow: true });
  assert.deepEqual(decideAdminCap(ro, "admin.comenzi.scriere"), { allow: false, reason: "rol" });
  assert.deepEqual(decideAdminCap(new Set(), "admin.panou"), { allow: false, reason: "rol" });
});

test("fiecare pagină Admin are gardă cu capabilitate VAMA (nu doar rolul)", () => {
  const pages = files.filter((f) => /(page|layout)\.tsx$/.test(f));
  assert.ok(pages.length >= 35, `pagini: ${pages.length}`);
  for (const f of pages) {
    const src = readFileSync(f, "utf8");
    const rel = relative(ADMIN_DIR, f);
    assert.ok(!/requireUser\(\["admin"\]/.test(src), `${rel}: requireUser(["admin"]) în loc de requireAdminPage`);
    assert.equal([...src.matchAll(/requireAdminPage\("/g)].length, 1, `${rel}: lipsește requireAdminPage`);
  }
});

test("fiecare server action Admin cere o capabilitate (fără requireAdmin() / requireRole([\"admin\"]))", () => {
  const actionFiles = [...files.filter((f) => /actions\.ts$/.test(f)), ...walk(GOSP_DIR).filter((f) => /actions\.ts$/.test(f))];
  let guarded = 0;
  for (const f of actionFiles) {
    const src = readFileSync(f, "utf8");
    const rel = relative(join(ADMIN_DIR, ".."), f);
    assert.ok(!/requireAdmin\(\)|requireRole\(\["admin"\]\)/.test(src), `${rel}: gardă doar pe rol`);
    if (!f.startsWith(ADMIN_DIR)) continue;
    // Fiecare funcție __impl din Admin începe cu o gardă de capabilitate (sau cu requireMaster, mai strict).
    for (const m of src.matchAll(/async function (\w+__impl)\([^)]*\)[^{]*\{([\s\S]*?)\n\}/g)) {
      assert.ok(/requireAdminCap\("|requireMaster\(\)/.test(m[2]), `${rel} › ${m[1]}: fără requireAdminCap`);
      guarded++;
    }
  }
  assert.ok(guarded >= 57, `acțiuni păzite: ${guarded}`);
});

test("adminul intră în acțiunile altor roluri doar cu capabilitate declarată (lista aprobată)", () => {
  const CONT_DIR = join(GOSP_DIR, "..");
  const crossings: Record<string, string[]> = {};
  for (const f of walk(CONT_DIR).filter((x) => /actions\.ts$/.test(x))) {
    const src = readFileSync(f, "utf8");
    // Nicio gardă nu mai trece adminul implicit: requireRole fără { admin } îl refuză.
    for (const m of src.matchAll(/requireRole\(\[[^\]]*\](?:, \{ admin: "([^"]+)" \})?\)/g)) if (m[1]) (crossings[relative(CONT_DIR, f)] ??= []).push(m[1]);
  }
  const uniq = Object.fromEntries(Object.entries(crossings).map(([k, v]) => [k, [...new Set(v)].sort()]));
  assert.deepEqual(uniq, {
    "gospodar/documente-actions.ts": ["admin.documente.scriere", "admin.financiar.scriere"],
    "gospodar/furaje/actions.ts": ["admin.aprovizionare.scriere"],
    "gospodar/livrari-actions.ts": ["admin.livrari.scriere"],
    "gospodar/loturi-actions.ts": ["admin.loturi.scriere"],
    "gospodar/securitate-actions.ts": ["admin.panou"],
    "gospodar/teren-actions.ts": ["admin.gospodarii.scriere"],
  });
});

test("toate capabilitățile folosite există și fiecare capabilitate e folosită de cel puțin o gardă", () => {
  const used = new Set([...files, ...walk(GOSP_DIR)].flatMap((f) => capsIn(readFileSync(f, "utf8"))));
  for (const c of used) assert.ok(Object.hasOwn(ADMIN_CAPS, c), `capabilitate necunoscută: ${c}`);
  for (const c of ALL_ADMIN_CAPS) assert.ok(used.has(c), `capabilitate nefolosită: ${c}`);
});

test("meniul Admin cere aceeași capabilitate ca garda paginii", () => {
  for (const [href, cap] of Object.entries(ADMIN_NAV_CAPS)) {
    if (!href.startsWith("/admin")) continue;
    const page = join(ADMIN_DIR, href.replace(/^\/admin\/?/, ""), "page.tsx");
    assert.deepEqual(capsIn(readFileSync(page, "utf8")), [cap], href);
  }
});
