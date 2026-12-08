import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/** GC-01 (static): fiecare pagină MASTER are gardă proprie MASTER, iar acțiunile MASTER verifică dreptul explicit. */
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk("src/app/master");

test("GC-01: fiecare pagină /master cere requireMasterUser (nu doar layout-ul)", () => {
  const pages = files.filter((f) => f.endsWith("page.tsx"));
  assert.ok(pages.length > 5);
  for (const f of pages) assert.match(readFileSync(f, "utf8"), /await requireMasterUser\(/, f);
});

test("GC-01: acțiunile server din /master nu se bazează pe rolul „admin” simplu", () => {
  for (const f of files.filter((x) => /actions\.ts$/.test(x))) {
    const s = readFileSync(f, "utf8");
    assert.match(s, /isMaster\(|requireMaster\(/, f);
    assert.doesNotMatch(s, /u\.role !== "admin"\)/, f);
  }
});

test("GC-01: DEMO, ștergerea datelor și conturile de administrator cer MASTER în Admin › Utilizatori", () => {
  const d = "src/app/(panou)/admin/utilizatori/";
  assert.match(readFileSync(d + "reset-actions.ts", "utf8"), /requireMaster\(\)/);
  assert.match(readFileSync(d + "demo-actions.ts", "utf8"), /requireMaster\(\)/);
  const a = readFileSync(d + "actions.ts", "utf8");
  assert.match(a, /d\.role === "admin" && !isMaster/);
  assert.equal((a.match(/await assertMayManage\(user\)/g) ?? []).length, 4);
});
