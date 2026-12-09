import type { SketchCell } from "@/lib/gis/pen-circuit";
/**
 * G05 / C03: schița traseului țarcului pentru CLIENT — cele 14 amplasamente simulate, normalizate (0…1), fără hartă și
 * fără coordonate reale. Amplasamentul de azi e evidențiat.
 */

export function CircuitSketch({ cells, current, pen }: { cells: SketchCell[]; current: number; pen: number }) {
  const W = 280, H = 120, pad = 6;
  const all = cells.flatMap((c) => c.corners);
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const k = Math.min((W - 2 * pad) / (maxX - minX || 1), (H - 2 * pad) / (maxY - minY || 1));
  const P = ([x, y]: [number, number]) => `${(pad + (x - minX) * k).toFixed(1)},${(pad + (maxY - y) * k).toFixed(1)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Țarcul ${pen}: traseul de 14 amplasamente, azi pe ${current}`} data-circuit-sketch={pen} data-current={current} className="max-w-sm">
      {cells.map((c) => {
        const cx = c.corners.reduce((s, p) => s + p[0], 0) / 4, cy = c.corners.reduce((s, p) => s + p[1], 0) / 4;
        const [tx, ty] = P([cx, cy]).split(",");
        return (
          <g key={c.position}>
            <polygon points={c.corners.map(P).join(" ")} fill={c.position === current ? "#16a34a" : "#f5f5dc"} stroke="#3f6212" strokeWidth={1} />
            <text x={tx} y={ty} fontSize={9} textAnchor="middle" dominantBaseline="middle" fill={c.position === current ? "#fff" : "#365314"}>{c.position}</text>
          </g>
        );
      })}
    </svg>
  );
}
