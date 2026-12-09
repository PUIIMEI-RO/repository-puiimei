import type { LandMeasurement } from "@/lib/governance";

/**
 * Planul unei versiuni măsurate (GIS-01): parcela și țarcurile, la scară, desenate din coordonatele sursei.
 * Același desen intră în anexa contractului pentru versiunea aprobată. Fără date personale.
 */
export function MeasurementPlan({ m, width = 360 }: { m: Pick<LandMeasurement, "parcel" | "pens" | "version">; width?: number }) {
  const all = [m.parcel, ...m.pens].flatMap((p) => p.points);
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const pad = 2, w = maxX - minX || 1, h = maxY - minY || 1;
  const scale = (width - 2 * pad) / w;
  const height = Math.round(h * scale + 2 * pad);
  const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${(pad + (x - minX) * scale).toFixed(1)},${(pad + (maxY - y) * scale).toFixed(1)}`).join(" ") + " Z";
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={`Planul măsurat, versiunea ${m.version}: parcela și ${m.pens.length} țarcuri`} data-measurement-plan={m.version} className="max-w-md rounded-lg bg-white ring-1 ring-slate-200">
      <path d={path(m.parcel.points)} fill="#ecfccb" stroke="#365314" strokeWidth={1.5} />
      {m.pens.map((p) => {
        const [cx, cy] = p.points.reduce(([a, b], [x, y]) => [a + x / p.points.length, b + y / p.points.length], [0, 0]);
        return (
          <g key={p.index}>
            <path d={path(p.points)} fill="#fde68a" stroke="#92400e" strokeWidth={1} />
            <text x={pad + (cx - minX) * scale} y={pad + (maxY - cy) * scale} fontSize={10} textAnchor="middle" dominantBaseline="middle" fill="#78350f">{p.index}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Tabelul anexei: aria parcelei și a fiecărui țarc, versiunea, sursa (amprentă) și sistemul de coordonate. */
export function MeasurementTable({ m }: { m: LandMeasurement }) {
  const fmt = (n: number) => n.toLocaleString("ro-RO", { maximumFractionDigits: 2 });
  return (
    <table className="mt-2 w-full text-sm" data-measurement-table={m.version}>
      <tbody>
        <tr><th className="pr-3 text-left font-semibold">Parcela</th><td>{fmt(m.parcelAreaM2)} m²</td></tr>
        {m.pens.map((p) => <tr key={p.index}><th className="pr-3 text-left font-normal">Țarcul {p.index}</th><td>{fmt(p.areaM2)} m²</td></tr>)}
        <tr><th className="pr-3 text-left font-semibold">Țarcuri, total</th><td>{fmt(m.pensAreaM2)} m²</td></tr>
        <tr><th className="pr-3 text-left font-normal text-slate-500">Sursă</th><td className="break-all text-xs text-slate-500">v{m.version} · {m.crs} · {m.fileName} · SHA-256 {m.sourceSha256.slice(0, 16)}…</td></tr>
      </tbody>
    </table>
  );
}

export const measurementStatus: Record<LandMeasurement["status"], string> = { propusa: "propusă", aprobata: "aprobată", respinsa: "respinsă", inlocuita: "înlocuită" };
