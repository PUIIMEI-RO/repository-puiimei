import { test } from "node:test";
import assert from "node:assert/strict";
import { advancePaid, cancelPhase, productionStarted, takeoverError, type CancelRequest } from "./cancellation.ts";

const lot = (started: number[]) => ({ penStarts: started.map((n) => ({ n, date: "2026-12-01", at: "", by: "t" })) });

test("liberă până pornește țarcul comenzii; apoi doar prin preluare; închisă după livrare / anulare", () => {
  assert.equal(cancelPhase({ status: "alocata-lot" }, lot([]), [2]), "libera");
  assert.equal(cancelPhase({ status: "alocata-lot" }, lot([1]), [2]), "libera", "alt țarc pornit nu contează");
  assert.equal(cancelPhase({ status: "alocata-lot" }, lot([1, 2]), [2, 3]), "doar-preluare");
  assert.equal(cancelPhase({ status: "noua" }, null, []), "libera");
  for (const status of ["livrata", "anulata", "in-livrare"] as const) assert.equal(cancelPhase({ status }, lot([]), [1]), "inchisa");
  assert.equal(productionStarted(null, [1]), false);
});

test("avansul: doar cel plătit sau declarat contează", () => {
  assert.equal(advancePaid({}), false);
  assert.equal(advancePaid({ feedPayment: { status: "de-platit" } }), false);
  assert.equal(advancePaid({ feedPayment: { status: "declarata" } }), true);
  assert.equal(advancePaid({ feedPayment: { status: "primita" } }), true);
});

test("preluarea: cerere în așteptare, precomandă activă fără lot, cel mult atâția pui", () => {
  const req: CancelRequest = { at: "", by: "c", status: "in-asteptare" };
  const original = { id: "a", birds: 20, lotCode: "L", cancelRequest: req };
  const taker = { id: "b", birds: 20, lotCode: null, status: "noua" as const };
  assert.equal(takeoverError(original, taker), null);
  assert.equal(takeoverError(original, { ...taker, birds: 12 }), null);
  assert.match(takeoverError(original, { ...taker, birds: 25 })!, /25 pui/);
  assert.match(takeoverError(original, { ...taker, lotCode: "X" })!, /deja un lot/);
  assert.match(takeoverError(original, { ...taker, status: "anulata" })!, /nu e activă/);
  assert.match(takeoverError({ ...original, cancelRequest: { ...req, status: "retrasa" } }, taker)!, /în așteptare/);
  assert.match(takeoverError(original, { ...taker, id: "a" })!, /pe ea însăși/);
});
