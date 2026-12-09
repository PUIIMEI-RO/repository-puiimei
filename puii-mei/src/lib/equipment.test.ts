import { test } from "node:test";
import assert from "node:assert/strict";
import { blocksCapacity, holdSize, nextStatuses, transition, type Incident } from "./equipment.ts";
import { commercialCapacity, operationalCapacity, theoreticalCapacity } from "./capacity.ts";

const now = new Date("2026-12-09T10:00:00Z");
const base: Incident = { id: "i1", equipmentId: "e1", farmSlug: "f", severity: "critica", status: "raportat", description: "Adăpătoarea curge", reportedBy: "g", at: now.toISOString(), events: [] };

test("GC-07: incidentul critic (sau urgent pe echipament critic) blochează capacitate; cel normal nu", () => {
  assert.equal(blocksCapacity("critica", "hranitor"), true);
  assert.equal(blocksCapacity("urgenta", "adapatoare"), true);
  assert.equal(blocksCapacity("urgenta", "hranitor"), false);
  assert.equal(blocksCapacity("normala", "tarc-mobil"), false);
  assert.equal(holdSize("tarc-mobil", 40, 200), 40);
  assert.equal(holdSize("adapost", 40, 200), 200);
});

test("GC-07: fluxul corectiv — reactivarea (închiderea) doar de admin, doar după verificare, cu notă", () => {
  let inc = base;
  const step = (to: Incident["status"], actor: "gospodar" | "manager" | "admin", note?: string) => {
    const r = transition(inc, to, actor, actor, note, now);
    if (r.ok) inc = r.incident;
    return r.ok;
  };
  assert.equal(step("inchis", "admin", "ok"), false); // nu sare peste verificare
  assert.equal(step("evaluat", "gospodar"), false);
  assert.equal(step("evaluat", "manager"), true);
  assert.equal(step("in-reparatie", "manager"), true);
  assert.equal(step("verificare", "manager"), false); // fără notă
  assert.equal(step("verificare", "manager", "Înlocuită garnitura"), true);
  assert.equal(step("inchis", "manager", "ok"), false);
  assert.deepEqual(nextStatuses("verificare", "admin").sort(), ["in-reparatie", "inchis"]);
  assert.equal(step("inchis", "admin", "Funcționează, verificat"), true);
  assert.equal(inc.events.length, 4);
  assert.equal(inc.events.at(-1)?.from, "verificare");
  assert.equal(step("evaluat", "admin"), false); // închis = final
});

test("G07: capacitatea teoretică / operațională / comercială, fără împărțire la zero și niciodată negativă", () => {
  assert.equal(theoreticalCapacity(100, 2.5), 880); // 100 m² × 22 kg / 2,5 kg
  assert.equal(theoreticalCapacity(100, 0), null);
  assert.equal(theoreticalCapacity(0, 2.5), null);
  assert.equal(operationalCapacity([300, 880, null, 240]), 240);
  assert.equal(operationalCapacity([null, undefined]), null);
  assert.equal(commercialCapacity({ operational: 240, committed: 200, holds: 40 }), 0);
  assert.equal(commercialCapacity({ operational: 240, committed: 230, holds: 40 }), 0);
  assert.equal(commercialCapacity({ operational: 240, committed: 100, holds: 40, biologicalReserve: 10 }), 90);
  assert.equal(commercialCapacity({ operational: null, committed: 0, holds: 0 }), null);
});
