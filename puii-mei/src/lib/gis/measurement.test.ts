import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { importMeasurement } from "./measurement.ts";
import { stereo70ToWgs84 } from "./stereo70.ts";
import { area, overlaps, selfIntersects, within, type Pt } from "./geometry.ts";

const FIX = readFileSync(new URL("./fixtures/gospodarie-sintetica.dxf", import.meta.url), "utf8");
const sha = "0".repeat(64);
const run = (dxf: string, crs = "EPSG:3844", declaredM2?: number) => importMeasurement({ dxf, crs, sourceSha256: sha, declaredM2 });

/** Referințe calculate cu PROJ 9 / pyproj (transformarea EPSG:15995), fixate aici. */
const PROJ: [number, number, number, number][] = [
  [500000, 500000, 45.9997181867, 24.9984457751],
  [587500, 700500, 47.7977417341, 26.1663847507],
  [330000, 480000, 45.7987304761, 22.8110943863],
  [600000, 350000, 44.6427482607, 26.2591231519],
  [680123.45, 610987.65, 46.9741293063, 27.3661891247],
  [250000, 620000, 47.0325447044, 21.7082862624],
];

test("Stereo70 → WGS84 identic cu PROJ (sub 1 cm) pe toată țara", () => {
  for (const [E, N, lat, lng] of PROJ) {
    const r = stereo70ToWgs84(E, N);
    assert.ok(Math.abs(r.lat - lat) * 111_320 < 0.01, `lat ${E},${N}`);
    assert.ok(Math.abs(r.lng - lng) * 78_000 < 0.01, `lng ${E},${N}`);
  }
});

test("GC-03: DXF cu CRS cunoscut → versiune cu arii măsurate, țarcuri și centrul în WGS84", () => {
  const r = run(FIX, "EPSG:3844", 1000);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.version.parcelAreaM2, 1000);
  assert.equal(r.version.pens.length, 14);
  assert.equal(r.version.pensAreaM2, 280);
  assert.equal(r.version.sourceSha256, sha);
  assert.match(r.version.transform, /15995/);
  // Centrul parcelei, comparat cu PROJ: 47.66762148544799, 25.246328344677345.
  assert.ok(Math.abs(r.version.centroid.lat - 47.6676215) < 1e-6);
  assert.ok(Math.abs(r.version.centroid.lng - 25.2463283) < 1e-6);
  assert.ok(r.version.warnings.some((w) => /CIRCLE/.test(w)));
  assert.equal(r.version.warnings.some((w) => /diferă/.test(w)), false);
});

test("GC-03: CRS necunoscut sau greșit → respins", () => {
  assert.equal(run(FIX, "EPSG:31700").ok, false);
  // Coordonate locale (0,0) citite ca Stereo70 cad în afara României.
  const local = FIX.replace(/\n518(\d{3})\.(\d{3})/g, "\n$1.$2").replace(/\n685(\d{3})\.(\d{3})/g, "\n$1.$2");
  const r = run(local);
  assert.equal(r.ok, false);
  if (!r.ok) assert.match(r.errors.join(" "), /România/);
});

const dxf = (polys: { layer: string; pts: Pt[]; closed?: boolean }[], units = "6") =>
  ["0", "SECTION", "2", "HEADER", "9", "$INSUNITS", "70", units, "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES",
    ...polys.flatMap((p) => ["0", "LWPOLYLINE", "8", p.layer, "90", String(p.pts.length), "70", p.closed === false ? "0" : "1", ...p.pts.flatMap(([x, y]) => ["10", String(x), "20", String(y)])]),
    "0", "ENDSEC", "0", "EOF"].join("\n");
const X = 518600, Y = 685400;
const rect = (x: number, y: number, w: number, h: number): Pt[] => [[X + x, Y + y], [X + x + w, Y + y], [X + x + w, Y + y + h], [X + x, Y + y + h]];
const parcel = { layer: "PARCELA", pts: rect(0, 0, 40, 25) };

test("GC-03: geometrie invalidă, în afara parcelei sau suprapusă → respinsă", () => {
  const cases: [string, ReturnType<typeof dxf>, RegExp][] = [
    ["deschisă", dxf([{ ...parcel, closed: false }]), /nu e închisă/],
    ["auto-intersectată", dxf([{ layer: "PARCELA", pts: [[X, Y], [X + 40, Y + 25], [X + 40, Y], [X, Y + 25]] }]), /se intersectează/],
    ["fără parcelă", dxf([{ layer: "TARC", pts: rect(1, 1, 5, 4) }]), /exact o parcelă/],
    ["două parcele", dxf([parcel, parcel]), /exact o parcelă/],
    ["țarc în afara parcelei", dxf([parcel, { layer: "TARC", pts: rect(38, 1, 5, 4) }]), /iese din parcelă/],
    ["țarcuri suprapuse", dxf([parcel, { layer: "TARC", pts: rect(1, 1, 5, 4) }, { layer: "TARC", pts: rect(3, 2, 5, 4) }]), /se suprapun/],
    ["țarcuri identice", dxf([parcel, { layer: "TARC", pts: rect(1, 1, 5, 4) }, { layer: "tarc", pts: rect(1, 1, 5, 4) }]), /se suprapun/],
    ["unități în inch", dxf([parcel], "1"), /nu sunt metri/],
    ["binar", "AutoCAD Binary DXF\r\n", /binar/],
  ];
  for (const [name, text, re] of cases) {
    const r = run(text);
    assert.equal(r.ok, false, name);
    if (!r.ok) assert.match(r.errors.join(" "), re, name);
  }
});

test("GC-03: țarcuri lipite (latură comună) sunt valide; diferența față de aria declarată e avertizare", () => {
  const r = run(dxf([parcel, { layer: "TARC", pts: rect(0, 0, 5, 4) }, { layer: "TARC", pts: rect(5, 0, 5, 4) }]), "EPSG:3844", 1200);
  assert.equal(r.ok, true);
  if (r.ok) assert.ok(r.version.warnings.some((w) => /diferă/.test(w)));
});

test("geometrie: arie, conținere, suprapunere, auto-intersecție", () => {
  const sq: Pt[] = [[0, 0], [10, 0], [10, 10], [0, 10]];
  assert.equal(area(sq), 100);
  assert.equal(within([[0, 0], [5, 0], [5, 5], [0, 5]], sq), true);
  assert.equal(overlaps(sq, [[10, 0], [20, 0], [20, 10], [10, 10]]), false);
  assert.equal(overlaps(sq, [[2, 2], [4, 2], [4, 4], [2, 4]]), true);
  assert.equal(selfIntersects([[0, 0], [10, 10], [10, 0], [0, 10]]), true);
});
