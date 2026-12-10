import { test } from "node:test";
import assert from "node:assert/strict";
import { SESSION_POLICY, STAFF_SESSION_POLICY, activeObligations, policyFor, deviceLabel, exportBundle, needsTouch, normalizePhone, sessionAlive, sessionExpiry } from "./account-security.ts";

const t0 = new Date("2026-12-10T10:00:00Z");
const s = (over: Partial<{ revokedAt: string; expiresAt: string; lastSeenAt: string }> = {}) => ({ expiresAt: sessionExpiry(t0).toISOString(), lastSeenAt: t0.toISOString(), ...over });
const at = (min: number) => new Date(t0.getTime() + min * 60_000);

test("C08 / GC08-17: sesiunea expiră la inactivitate și la durata maximă; revocarea o închide imediat", () => {
  assert.equal(sessionAlive(s(), at(5)), true);
  assert.equal(sessionAlive(s(), at(SESSION_POLICY.idleMinutes)), false, "inactivitate");
  assert.equal(sessionAlive(s({ lastSeenAt: at(SESSION_POLICY.absoluteHours * 60 - 1).toISOString() }), at(SESSION_POLICY.absoluteHours * 60)), false, "durata maximă, chiar activă");
  assert.equal(sessionAlive(s({ revokedAt: at(1).toISOString() }), at(2)), false);
  assert.equal(needsTouch(s(), at(4)), false);
  assert.equal(needsTouch(s(), at(5)), true);
});

test("C08: eticheta dispozitivului e grosieră (browser · sistem), fără amprentare", () => {
  assert.equal(deviceLabel("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36"), "Chrome · Android");
  assert.equal(deviceLabel("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1"), "Safari · iOS");
  assert.equal(deviceLabel(undefined), "Browser · necunoscut");
});

test("C08 / GC08-18: obligațiile active blochează dezactivarea imediată", () => {
  assert.deepEqual(activeObligations({ orders: [{ number: "P1", status: "livrata" }, { number: "P2", status: "anulata" }], cases: [{ number: "S1", status: "inchisa" }] }), []);
  assert.deepEqual(activeObligations({ orders: [{ number: "P3", status: "alocata-lot" }], cases: [{ number: "S2", status: "in-analiza" }] }), ["Comanda P3 e în curs", "Sesizarea S2 e deschisă"]);
});

test("C08: rectificarea telefonului se normalizează; exportul nu conține secrete", () => {
  assert.equal(normalizePhone("+40 722 123 456"), "0722123456");
  assert.equal(normalizePhone("0722-123-456"), "0722123456");
  assert.equal(normalizePhone("123"), null);
  const user = { id: "u1", email: "a@b.ro", name: "A", phone: "0722123456", role: "client", createdAt: "x", passwordHash: "scrypt$secret", mfa: { secret: "k" }, setupToken: "tok" };
  const out = JSON.stringify(exportBundle({ user, orders: [], prefs: null, sessions: [{ createdAt: "x", lastSeenAt: "y", device: "Chrome · Android", method: "parola+otp" }], cases: [], requests: [], at: "z" }));
  for (const secret of ["scrypt$secret", "tok", '"k"', "passwordHash", "setupToken"]) assert.ok(!out.includes(secret), secret);
  assert.match(out, /Chrome · Android/);
});

test("C08: regula strictă e doar pentru clienți; celelalte roluri păstrează 14 zile, dar revocabile pe server", () => {
  assert.equal(policyFor("client"), SESSION_POLICY);
  assert.equal(policyFor("client").persistent, false);
  assert.equal(policyFor("gospodar"), STAFF_SESSION_POLICY);
  assert.equal(sessionAlive(s({ expiresAt: sessionExpiry(t0, STAFF_SESSION_POLICY).toISOString() }), at(24 * 60), STAFF_SESSION_POLICY), true);
});
