/**
 * Cititor DXF minimal (ASCII), pur (GIS-01, P1b spike). Citește doar ce trebuie pentru planul unei gospodării:
 * unitățile din antet ($INSUNITS) și poliliniile (LWPOLYLINE, POLYLINE/VERTEX/SEQEND) cu stratul lor.
 * Nu interpretează arce (bulge), blocuri sau spline: le semnalează, nu le ghicește (fail closed la import).
 */
export interface DxfPolyline {
  layer: string;
  closed: boolean;
  points: [number, number][];
  /** Are segmente curbe (bulge ≠ 0): nu sunt aproximate. */
  curved: boolean;
}
export interface DxfDocument {
  insUnits: number | null;
  polylines: DxfPolyline[];
  /** Tipuri de entități ignorate (ex. CIRCLE, INSERT), cu numărul lor. */
  ignored: Record<string, number>;
}

export class DxfError extends Error {}

function pairs(text: string): [number, string][] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  if (lines.length < 2) throw new DxfError("Fișierul nu e DXF text.");
  const out: [number, string][] = [];
  for (let i = 0; i + 1 < lines.length; i += 2) {
    const code = Number(lines[i].trim());
    if (!Number.isInteger(code)) throw new DxfError(`Cod de grup invalid pe linia ${i + 1}.`);
    out.push([code, lines[i + 1].trim()]);
  }
  return out;
}

export function parseDxf(text: string): DxfDocument {
  if (text.startsWith("AutoCAD Binary DXF")) throw new DxfError("DXF binar nesuportat; exportă DXF ASCII.");
  const p = pairs(text);
  let insUnits: number | null = null;
  const polylines: DxfPolyline[] = [];
  const ignored: Record<string, number> = {};
  let section = "";
  for (let i = 0; i < p.length; i++) {
    const [code, value] = p[i];
    if (code === 0 && value === "SECTION" && p[i + 1]?.[0] === 2) { section = p[i + 1][1]; i++; continue; }
    if (code === 0 && value === "ENDSEC") { section = ""; continue; }
    if (section === "HEADER" && code === 9 && value === "$INSUNITS") {
      const v = p[i + 1];
      if (v?.[0] === 70) insUnits = Number(v[1]);
      continue;
    }
    if (section !== "ENTITIES" || code !== 0) continue;
    if (value === "LWPOLYLINE") {
      let layer = "0", flags = 0, curved = false, x: number | null = null;
      const pts: [number, number][] = [];
      let j = i + 1;
      for (; j < p.length && p[j][0] !== 0; j++) {
        const [c, v] = p[j];
        if (c === 8) layer = v;
        else if (c === 70) flags = Number(v);
        else if (c === 10) x = Number(v);
        else if (c === 20 && x !== null) { pts.push([x, Number(v)]); x = null; }
        else if (c === 42 && Number(v) !== 0) curved = true;
      }
      polylines.push({ layer, closed: (flags & 1) === 1, points: pts, curved });
      i = j - 1;
    } else if (value === "POLYLINE") {
      let layer = "0", flags = 0, curved = false;
      const pts: [number, number][] = [];
      let j = i + 1;
      for (; j < p.length && p[j][0] !== 0; j++) {
        if (p[j][0] === 8) layer = p[j][1];
        else if (p[j][0] === 70) flags = Number(p[j][1]);
      }
      while (j < p.length && p[j][0] === 0 && p[j][1] === "VERTEX") {
        let x: number | null = null, y: number | null = null;
        j++;
        for (; j < p.length && p[j][0] !== 0; j++) {
          if (p[j][0] === 10) x = Number(p[j][1]);
          else if (p[j][0] === 20) y = Number(p[j][1]);
          else if (p[j][0] === 42 && Number(p[j][1]) !== 0) curved = true;
        }
        if (x !== null && y !== null) pts.push([x, y]);
      }
      if (p[j]?.[1] === "SEQEND") j++;
      polylines.push({ layer, closed: (flags & 1) === 1, points: pts, curved });
      i = j - 1;
    } else if (value !== "VERTEX" && value !== "SEQEND") {
      ignored[value] = (ignored[value] ?? 0) + 1;
    }
  }
  for (const pl of polylines) {
    // Unele programe închid repetând primul vârf în loc de flag.
    const [f, l] = [pl.points[0], pl.points[pl.points.length - 1]];
    if (pl.points.length > 3 && f && l && f[0] === l[0] && f[1] === l[1]) { pl.points.pop(); pl.closed = true; }
    if (pl.points.some(([x, y]) => !Number.isFinite(x) || !Number.isFinite(y))) throw new DxfError(`Coordonate nenumerice pe stratul ${pl.layer}.`);
  }
  return { insUnits, polylines, ignored };
}
