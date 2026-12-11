import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { canonicalJson, nextVersion, type ContractInputs, type ContractVersion } from "./contract-snapshot.ts";

const sha = (i: ContractInputs) => createHash("sha256").update(canonicalJson(i)).digest("hex");
const base = (farm: string, lot: string, price = 30): ContractInputs => ({
  order: { number: "PM2612-AAAAA", birds: 10, createdAt: "2026-12-01", zoneId: "z", customer: { name: "C", phone: "07", email: "c@x.ro" }, estimate: { pricePerKg: price, total: 1050, estimatedKg: 35, deliveryFee: 0 }, address: "Str. 1" },
  lot: { code: lot, growthDays: 60 },
  farm: { slug: farm, name: farm, owner: "o", village: "v", county: "SV", veterinaryRegistration: "x" },
  payment: { holder: "h", iban: "RO49AAAA1B31007593840000", feedPricePerKg: 2, chickPricePerBird: 5 },
  zone: { name: "Suceava" },
});
const meta = { at: "t1", by: "sistem", reason: "alocare" as const };
const v1Of = (i: ContractInputs): ContractVersion => {
  const r = nextVersion([], i, sha(i), meta);
  if (!r.ok || !r.version) throw new Error("v1");
  return r.version;
};

test("JSON canonic: ordinea cheilor nu schimbă amprenta", () => {
  assert.equal(canonicalJson({ b: 1, a: { d: 2, c: undefined, e: [1, { y: 1, x: 2 }] } }), '{"a":{"d":2,"e":[1,{"x":2,"y":1}]},"b":1}');
});

test("GC08-02/04: prima alocare → v1; aceeași convenție → nicio versiune nouă (idempotent)", () => {
  const i = base("ferma-a", "L1");
  const r = nextVersion([], i, sha(i), meta);
  assert.ok(r.ok && r.version);
  assert.equal(r.version.version, 1);
  assert.equal(r.version.reason, "alocare");
  const again = nextVersion([r.version], i, sha(i), meta);
  assert.ok(again.ok && again.version === null);
});

test("GC08-02: substituirea gospodăriei fără motiv e refuzată; cu motiv → v2 „realocare”, v1 rămâne intactă", () => {
  const a = base("ferma-a", "L1");
  const v1 = v1Of(a);
  const b = base("ferma-b", "L7");
  const refused = nextVersion([v1], b, sha(b), { ...meta, reason: "realocare" });
  assert.ok(!refused.ok);
  const ok = nextVersion([v1], b, sha(b), { ...meta, reason: "realocare", note: "Gospodăria A a pierdut lotul (incendiu)" });
  assert.ok(ok.ok && ok.version && ok.substitution);
  assert.equal(ok.version.version, 2);
  assert.equal(ok.version.reason, "realocare");
  assert.deepEqual(ok.changes, ["gospodăria", "lotul"]);
  assert.equal(v1.inputs.farm?.slug, "ferma-a");
});

test("GC08-04: alt lot în aceeași gospodărie → „modificare”, fără motiv obligatoriu", () => {
  const a = base("ferma-a", "L1");
  const v1 = v1Of(a);
  const b = base("ferma-a", "L2");
  const r = nextVersion([v1], b, sha(b), meta);
  assert.ok(r.ok && r.version && !r.substitution);
  assert.equal(r.version.reason, "modificare");
  assert.deepEqual(r.changes, ["lotul"]);
});
