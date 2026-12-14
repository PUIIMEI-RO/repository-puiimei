import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CATALOG,
  CONSENT_VERSION,
  TEMPLATES,
  dedupKey,
  defaultPrefs,
  escalationDue,
  NOTIFY_POLICY,
  externalSafe,
  isoWeek,
  plan,
  render,
  setPreannounce,
  weeklyDigest,
  type NotifyEvent,
} from "./notify.ts";

const at = "2026-12-10T08:00:00Z";
const full = { account: true, email: true, phone: true };

test("C07 / GC08-15: importantele pleacă imediat pe toate canalele; SMS doar pentru importante", () => {
  const p = defaultPrefs("u:1", at);
  assert.deepEqual(plan("livrare-programata", p, full), { now: ["in-app", "email", "sms"], digest: false });
  const info = plan("productie-actualizare", p, full);
  assert.deepEqual(info.now, ["in-app"], "informativa: fără e-mail sau SMS imediat");
  assert.equal(info.digest, true, "informativa intră în rezumatul săptămânal");
});

test("C07: SMS-ul și rezumatul sunt opționale; e-mailul pentru esențiale nu se poate opri", () => {
  const p = { ...defaultPrefs("u:1", at), sms: false, digest: false };
  assert.deepEqual(plan("comanda-alocata", p, full).now, ["in-app", "email"]);
  assert.equal(plan("productie-actualizare", p, full).digest, false);
  assert.deepEqual(plan("comanda-alocata", p, { account: false, email: true, phone: true }).now, ["email"], "fără cont: fără cutie în aplicație");
});

test("C07 / GC08-16: preanunț doar cu opt-in pe versiunea curentă; revocarea blochează expedierea", () => {
  const base = defaultPrefs("e:x", at);
  assert.ok(plan("preanunt-precomenzi", base, full).blocked, "fără opt-in nu pleacă");
  const on = setPreannounce(base, true, at);
  assert.equal(on.consent?.version, CONSENT_VERSION);
  assert.deepEqual(plan("deschidere-precomenzi", on, full).now, ["in-app", "email"], "comercialele nu merg pe SMS");
  const off = setPreannounce(on, false, "2026-12-11T08:00:00Z");
  assert.equal(off.consent?.revokedAt, "2026-12-11T08:00:00Z", "istoricul acordului rămâne, cu data retragerii");
  assert.ok(plan("preanunt-precomenzi", off, full).blocked);
  const stale = { ...on, consent: { version: "C07-COM-vechi", at } };
  assert.ok(plan("preanunt-precomenzi", stale, full).blocked, "acordul pe o versiune veche nu mai e valid");
});

test("C07: comercialele nu sunt esențiale și niciun șablon nu promite rezervare automată", () => {
  for (const e of ["preanunt-precomenzi", "deschidere-precomenzi"] as const) {
    assert.equal(CATALOG[e].essential, false);
    assert.match(TEMPLATES.ro[e]({}).body, /Nu s-a făcut nicio comandă sau rezervare/);
    assert.match(TEMPLATES.en[e]({}).body, /No order or reservation/);
  }
});

test("C07: cheia de deduplicare separă evenimentul, destinatarul, canalul și șablonul", () => {
  const a = dedupKey("o1:alocata", "u:1", "email", "comanda-alocata");
  assert.equal(a, dedupKey("o1:alocata", "u:1", "email", "comanda-alocata"));
  assert.notEqual(a, dedupKey("o1:alocata", "u:1", "sms", "comanda-alocata"));
  assert.notEqual(a, dedupKey("o1:alocata", "u:2", "email", "comanda-alocata"));
});

test("C07: șabloane RO / EN pentru toate evenimentele, fără date private", () => {
  for (const e of Object.keys(CATALOG) as NotifyEvent[]) {
    for (const lang of ["ro", "en"] as const) {
      const r = render(e, lang, { number: "P-1", lotCode: "L1", extra: "x", season: "vara 2027" });
      assert.ok(r.subject && r.body, `${lang}/${e}`);
    }
  }
  assert.equal(externalSafe("Plătește în RO49AAAA1B31007593840000"), false);
  assert.equal(externalSafe("Poziția 47.6512, 26.2559"), false);
  assert.throws(() => render("productie-actualizare", "ro", { extra: "lotul e la 47.65123, 26.25591" }));
});

test("C07: săptămâna ISO în ora României și rezumatul sortat", () => {
  assert.equal(isoWeek(new Date("2026-12-10T12:00:00Z")), "2026-W50");
  assert.equal(isoWeek(new Date("2026-12-27T23:30:00Z")), "2026-W53", "luni 28.12, 01:30 în România");
  assert.equal(isoWeek(new Date("2027-01-03T12:00:00Z")), "2026-W53");
  const d = weeklyDigest([{ at: "2026-12-09T10:00:00Z", title: "B" }, { at: "2026-12-08T10:00:00Z", title: "A" }], "2026-W50", "ro", "https://x/comanda/t");
  assert.match(d.text, /• A\n• B/);
});

test("C07: escaladarea criticelor necitite — pragul aprobat e 4 ore (fondator, 14.12.2026); fără prag, oprită", () => {
  const item = { event: "siguranta-alimentara" as const, at };
  const later = new Date("2026-12-12T08:00:00Z");
  assert.equal(NOTIFY_POLICY.criticalUnreadHours, 4);
  assert.equal(escalationDue(item, later), true, "cu pragul aprobat escaladează");
  assert.equal(escalationDue(item, new Date(Date.parse(at) + 3 * 3_600_000)), false, "sub 4 ore nu");
  assert.equal(escalationDue(item, later, { criticalUnreadHours: null }), false, "fără prag nu escaladează");
  assert.equal(escalationDue(item, later, { criticalUnreadHours: 4 }), true);
  assert.equal(escalationDue({ ...item, readAt: at }, later, { criticalUnreadHours: 4 }), false);
  assert.equal(escalationDue({ event: "avans-primit", at }, later, { criticalUnreadHours: 4 }), false, "doar criticele");
});
