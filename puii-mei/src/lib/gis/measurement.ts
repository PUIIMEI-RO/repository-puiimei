/**
 * GIS-01 (CP-GC01 G04, GC-03): importul unui plan măsurat DXF într-o versiune de măsurătoare imutabilă.
 * Pur: primește textul DXF + CRS-ul declarat, întoarce fie versiunea (poligoane, arii, centrul în WGS84, amprenta
 * sursei), fie lista de motive de respingere. Nimic nu se ghicește: CRS necunoscut, unități nedeclarate în metri,
 * poligoane deschise / curbe / auto-intersectate, țarcuri în afara parcelei sau suprapuse, puncte în afara României →
 * respins. Persistența (versiuni, aprobare, anexa la contract) e pe server.
 */
import { parseDxf, DxfError } from "./dxf.ts";
import { area, centroid, overlaps, selfIntersects, within, type Pt } from "./geometry.ts";
import { HELMERT_19, stereo70ToWgs84 } from "./stereo70.ts";
import { validPoint } from "../geo-eligibility.ts";

/** CRS-urile acceptate. Doar Stereo70 e verificat (teste față de PROJ). */
export const SUPPORTED_CRS = { "EPSG:3844": "Stereo70 (Pulkovo 1942(58))" } as const;
export type SupportedCrs = keyof typeof SUPPORTED_CRS;

/** Straturile recunoscute (fără diferență de majuscule). Restul se ignoră și se raportează. */
export const LAYERS = { parcel: ["PARCELA", "CONTUR", "PERIMETRU"], pen: ["TARC", "TARCURI", "ȚARC", "ȚARCURI"] };

export interface MeasuredPolygon {
  role: "parcela" | "tarc";
  index: number;
  layer: string;
  areaM2: number;
  /** Vârfurile în CRS-ul sursei (metri). */
  points: Pt[];
}
export interface MeasurementVersion {
  crs: SupportedCrs;
  transform: string;
  sourceSha256: string;
  parcel: MeasuredPolygon;
  pens: MeasuredPolygon[];
  parcelAreaM2: number;
  pensAreaM2: number;
  /** Centrul parcelei în WGS84: sursa exactă a coordonatelor gospodăriei (GEO-80) după aprobare. */
  centroid: { lat: number; lng: number };
  warnings: string[];
}
export type ImportResult = { ok: true; version: MeasurementVersion } | { ok: false; errors: string[] };

const r2 = (n: number) => Math.round(n * 100) / 100;
const up = (s: string) => s.trim().toUpperCase();

export function importMeasurement(input: { dxf: string; crs: string; sourceSha256: string; declaredM2?: number | null; toleranceRatio?: number }): ImportResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!(input.crs in SUPPORTED_CRS)) return { ok: false, errors: [`Sistemul de coordonate „${input.crs}” nu e acceptat (doar ${Object.keys(SUPPORTED_CRS).join(", ")}).`] };
  let doc;
  try {
    doc = parseDxf(input.dxf);
  } catch (e) {
    return { ok: false, errors: [e instanceof DxfError ? e.message : "Fișierul DXF nu poate fi citit."] };
  }
  if (doc.insUnits !== null && doc.insUnits !== 0 && doc.insUnits !== 6) errors.push(`Unitățile desenului nu sunt metri ($INSUNITS = ${doc.insUnits}).`);
  if (doc.insUnits === null || doc.insUnits === 0) warnings.push("Desenul nu declară unitățile; s-au considerat metri (Stereo70).");
  for (const [t, n] of Object.entries(doc.ignored)) warnings.push(`Ignorat: ${n} × ${t}.`);

  const polys = doc.polylines.map((p) => ({ ...p, L: up(p.layer) }));
  const parcels = polys.filter((p) => LAYERS.parcel.includes(p.L));
  const pens = polys.filter((p) => LAYERS.pen.includes(p.L));
  const other = polys.filter((p) => !LAYERS.parcel.includes(p.L) && !LAYERS.pen.includes(p.L));
  if (other.length) warnings.push(`Ignorate: ${other.length} polilinii pe alte straturi (${[...new Set(other.map((o) => o.layer))].join(", ")}).`);
  if (parcels.length !== 1) errors.push(`Trebuie exact o parcelă (strat ${LAYERS.parcel[0]}); găsite: ${parcels.length}.`);

  const check = (p: (typeof polys)[number], name: string) => {
    if (!p.closed) errors.push(`${name}: polilinia nu e închisă.`);
    if (p.curved) errors.push(`${name}: conține arce; exportă doar segmente drepte.`);
    if (p.points.length < 3) errors.push(`${name}: are mai puțin de 3 vârfuri.`);
    else if (selfIntersects(p.points)) errors.push(`${name}: laturile se intersectează.`);
    else if (area(p.points) < 0.01) errors.push(`${name}: arie nulă.`);
  };
  parcels.forEach((p, i) => check(p, parcels.length > 1 ? `Parcela ${i + 1}` : "Parcela"));
  pens.forEach((p, i) => check(p, `Țarcul ${i + 1}`));
  if (errors.length) return { ok: false, errors };

  const parcel = parcels[0];
  // Toate vârfurile trebuie să cadă în România după transformare (verifică și CRS-ul greșit, ex. coordonate locale).
  const outside = [parcel, ...pens].some((p) => p.points.some(([x, y]) => !validPoint(stereo70ToWgs84(x, y))));
  if (outside) return { ok: false, errors: ["Coordonatele nu cad în România în Stereo70: verifică sistemul de coordonate al fișierului."] };

  pens.forEach((p, i) => {
    if (!within(p.points, parcel.points)) errors.push(`Țarcul ${i + 1} iese din parcelă.`);
    for (let j = i + 1; j < pens.length; j++) if (overlaps(p.points, pens[j].points)) errors.push(`Țarcurile ${i + 1} și ${j + 1} se suprapun.`);
  });
  const parcelAreaM2 = r2(area(parcel.points));
  const tol = input.toleranceRatio ?? 0.05;
  if (input.declaredM2 && Math.abs(parcelAreaM2 - input.declaredM2) > input.declaredM2 * tol)
    warnings.push(`Aria măsurată (${parcelAreaM2} m²) diferă de cea declarată (${input.declaredM2} m²) cu peste ${Math.round(tol * 100)}%.`);
  if (errors.length) return { ok: false, errors };

  const [cx, cy] = centroid(parcel.points);
  const c = stereo70ToWgs84(cx, cy);
  const mk = (p: (typeof polys)[number], role: "parcela" | "tarc", index: number): MeasuredPolygon => ({ role, index, layer: p.layer, areaM2: r2(area(p.points)), points: p.points });
  const penPolys = pens.map((p, i) => mk(p, "tarc", i + 1));
  return {
    ok: true,
    version: {
      crs: input.crs as SupportedCrs,
      transform: HELMERT_19.id,
      sourceSha256: input.sourceSha256,
      parcel: mk(parcel, "parcela", 0),
      pens: penPolys,
      parcelAreaM2,
      pensAreaM2: r2(penPolys.reduce((s, p) => s + p.areaM2, 0)),
      centroid: { lat: Math.round(c.lat * 1e7) / 1e7, lng: Math.round(c.lng * 1e7) / 1e7 },
      warnings,
    },
  };
}
