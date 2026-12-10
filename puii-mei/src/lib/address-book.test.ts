import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_ADDRESSES, activeAddresses, archiveAddress, currentVersion, geoReview, saveAddress, validNewEmail, type SavedAddress } from "./address-book.ts";
import { destinationPoint } from "./geo-eligibility.ts";

const farm = { lat: 47.65, lng: 26.25 };
const near = destinationPoint(farm, 90, 30);
const far = destinationPoint(farm, 90, 95);
const t = (n: number) => `2026-12-1${n}T10:00:00Z`;

test("C08 / GC08-18: o modificare adaugă o versiune; versiunile vechi rămân neschimbate", () => {
  let book: SavedAddress[] = saveAddress([], "a1", { label: "Acasă", text: "Str. Morii 3, Rădăuți", lat: near.lat, lng: near.lng }, t(0));
  assert.equal(book[0].isDefault, true, "prima adresă devine implicită");
  const v1 = structuredClone(book[0].versions[0]);
  book = saveAddress(book, "a1", { label: "Acasă", text: "Str. Morii 5, Rădăuți", lat: near.lat, lng: near.lng }, t(1));
  assert.equal(book[0].versions.length, 2);
  assert.deepEqual(book[0].versions[0], v1, "versiunea 1 neatinsă");
  assert.equal(currentVersion(book[0]).v, 2);
  const same = saveAddress(book, "a1", { label: "Acasă", text: "Str. Morii 5, Rădăuți", lat: near.lat, lng: near.lng }, t(2));
  assert.equal(same[0].versions.length, 2, "fără schimbare, fără versiune nouă");
});

test("C08: arhivarea nu șterge; implicita trece pe altă adresă; validări și limită", () => {
  let book = saveAddress([], "a1", { label: "Acasă", text: "Str. Morii 3" }, t(0));
  book = saveAddress(book, "a2", { label: "Birou", text: "Bd. Unirii 10" }, t(1));
  book = archiveAddress(book, "a1", t(2));
  assert.equal(book.length, 2, "arhivată, nu ștearsă");
  assert.deepEqual(activeAddresses(book).map((a) => [a.id, a.isDefault]), [["a2", true]]);
  assert.throws(() => saveAddress(book, "a1", { label: "Acasă", text: "Str. Morii 9" }, t(3)), /arhivată/);
  assert.throws(() => saveAddress([], "x", { label: "", text: "Str. Morii 3" }, t(0)), /nume scurt/);
  assert.throws(() => saveAddress([], "x", { label: "A", text: "abc" }, t(0)), /adresa completă/);
  let full: SavedAddress[] = [];
  for (let i = 0; i < MAX_ADDRESSES; i++) full = saveAddress(full, `a${i}`, { label: `A${i}`, text: `Strada ${i} nr. 1` }, t(0));
  assert.throws(() => saveAddress(full, "extra", { label: "X", text: "Strada X nr. 1" }, t(0)), /cel mult/);
});

test("C08 / GEO-80: versiunea nouă se reevaluează față de gospodăriile comenzilor active (fail closed fără pin)", () => {
  const book = saveAddress([], "a1", { label: "Acasă", text: "Str. Morii 3", lat: far.lat, lng: far.lng }, t(0));
  const r = geoReview(book[0], [
    { number: "P1", pickup: false, farmName: "G1", farm },
    { number: "P2", pickup: true, farmName: "G2", farm },
    { number: "P3", pickup: false, farmName: "G3", farm: null },
  ]);
  assert.deepEqual(r.map((x) => [x.number, x.decision.status]), [["P1", "peste-limita"], ["P3", "nedeterminat"]], "ridicarea personală nu contează");
  const ok = geoReview(saveAddress([], "a1", { label: "Acasă", text: "Str. Morii 3", lat: near.lat, lng: near.lng }, t(0))[0], [{ number: "P1", pickup: false, farmName: "G1", farm }]);
  assert.equal(ok[0].decision.status, "eligibil");
  const nopin = geoReview(saveAddress([], "a1", { label: "Acasă", text: "Str. Morii 3" }, t(0))[0], [{ number: "P1", pickup: false, farmName: "G1", farm }]);
  assert.equal(nopin[0].decision.status, "nedeterminat");
});

test("C08: e-mailul nou e validat și diferit de cel actual", () => {
  assert.equal(validNewEmail("a@b.ro", " Nou@Exemplu.RO "), "nou@exemplu.ro");
  assert.throws(() => validNewEmail("a@b.ro", "A@B.ro"), /aceeași/);
  assert.throws(() => validNewEmail("a@b.ro", "fara-arond"), /nu e validă/);
});
