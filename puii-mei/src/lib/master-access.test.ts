import { test } from "node:test";
import assert from "node:assert/strict";
import { isMasterUser, parseMasterUsers } from "./master-access.ts";

const base = { id: "u1", role: "admin" as const, email: "ana@ex.ro", username: "ana", status: "activ" as const };
const opts = (raw = "") => ({ envAdminId: "env-admin", masterUsers: parseMasterUsers(raw) });

test("GC-01: adminul din mediu e MASTER", () => {
  assert.equal(isMasterUser({ ...base, id: "env-admin" }, opts()), true);
});
test("GC-01: un admin obișnuit NU e MASTER (refuz implicit)", () => {
  assert.equal(isMasterUser(base, opts()), false);
});
test("GC-01: MASTER doar prin listă explicită (e-mail sau utilizator, fără diferență de majuscule)", () => {
  assert.equal(isMasterUser(base, opts(" ANA@ex.ro ")), true);
  assert.equal(isMasterUser(base, opts("x@y.ro, ana")), true);
});
test("GC-01: lista nu ridică alte roluri, conturi inactive sau DEMO", () => {
  assert.equal(isMasterUser({ ...base, role: "manager-zonal" as never }, opts("ana")), false);
  assert.equal(isMasterUser({ ...base, status: "dezactivat" as never }, opts("ana")), false);
  assert.equal(isMasterUser({ ...base, demo: true }, opts("ana")), false);
  assert.equal(isMasterUser(null, opts("ana")), false);
});
