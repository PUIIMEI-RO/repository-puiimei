import { area, within, type Pt } from "./geometry.ts";
import { CYCLE_POLICY } from "../rotation.ts";

/**
 * G05 (fondator, 09.12.2026): traseul SIMULAT al țarcului mobil. La înregistrarea gospodăriei se măsoară zona fiecărui
 * țarc (conturul din planul DXF); platforma așază în interiorul conturului cele 14 amplasamente ale circuitului, ca
 * bloc de 2 × 7 celule egale, parcurs în inel: rândul A de la 1 la 7, rândul B înapoi de la 8 la 14. Astfel fiecare
 * amplasament e lipit de următorul, iar 14 e lipit de 1 (circuit închis, GC08-01).
 *
 * Căutarea: pentru fiecare orientare dată de laturile conturului, cea mai mare celulă (pornind de la √(arie / 14)) pentru
 * care tot blocul încape în contur, pe o grilă de deplasări. Pur, determinist, în metri (sistemul planului).
 */
export interface CircuitCell {
  /** Amplasamentul 1…14. */
  position: number;
  corners: Pt[];
  center: Pt;
}
export type CircuitResult = { ok: true; cells: CircuitCell[]; cellM: number; angleRad: number } | { ok: false; reason: string };

const ROWS = 2;
const COLS = CYCLE_POLICY.positions / ROWS; // 7
const MIN_CELL_M = 1.5;

const rot = ([x, y]: Pt, a: number): Pt => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

/** Ordinea inelului: (rând, coloană) pentru amplasamentul 1…14. */
export function ringOrder(): { row: number; col: number }[] {
  const a = Array.from({ length: COLS }, (_, c) => ({ row: 0, col: c }));
  const b = Array.from({ length: COLS }, (_, c) => ({ row: 1, col: COLS - 1 - c }));
  return [...a, ...b];
}

/** Două celule ale inelului sunt vecine (latură comună). */
export const adjacent = (p: { row: number; col: number }, q: { row: number; col: number }) => Math.abs(p.row - q.row) + Math.abs(p.col - q.col) === 1;

export function simulateCircuit(zone: Pt[]): CircuitResult {
  if (zone.length < 3) return { ok: false, reason: "Conturul țarcului lipsește." };
  const a = area(zone);
  const start = Math.sqrt(a / CYCLE_POLICY.positions);
  if (start < MIN_CELL_M) return { ok: false, reason: `Zona e prea mică pentru 14 amplasamente (${Math.round(a)} m²).` };
  const angles = new Set<number>();
  for (let i = 0; i < zone.length; i++) {
    const [x1, y1] = zone[i], [x2, y2] = zone[(i + 1) % zone.length];
    const t = Math.atan2(y2 - y1, x2 - x1);
    for (const v of [t, t + Math.PI / 2]) angles.add(Math.round((((v % Math.PI) + Math.PI) % Math.PI) * 1e6) / 1e6);
  }
  const order = [...angles].sort((x, y) => x - y);
  for (let s = start; s >= MIN_CELL_M; s *= 0.95) {
    for (const ang of order) {
      const local = zone.map((p) => rot(p, -ang));
      const xs = local.map((p) => p[0]), ys = local.map((p) => p[1]);
      const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      const w = COLS * s, h = ROWS * s;
      if (w > x1 - x0 + 1e-9 || h > y1 - y0 + 1e-9) continue;
      const step = s / 4;
      for (let oy = y0; oy + h <= y1 + 1e-9; oy += step) {
        for (let ox = x0; ox + w <= x1 + 1e-9; ox += step) {
          const block: Pt[] = [[ox, oy], [ox + w, oy], [ox + w, oy + h], [ox, oy + h]];
          if (!within(block, local)) continue;
          const cells = ringOrder().map(({ row, col }, i) => {
            const cx = ox + col * s, cy = oy + row * s;
            const corners: Pt[] = ([[cx, cy], [cx + s, cy], [cx + s, cy + s], [cx, cy + s]] as Pt[]).map((p) => rot(p, ang));
            return { position: i + 1, corners, center: rot([cx + s / 2, cy + s / 2], ang) };
          });
          return { ok: true, cells, cellM: Math.round(s * 100) / 100, angleRad: ang };
        }
      }
    }
  }
  return { ok: false, reason: "Cele 14 amplasamente nu încap în conturul măsurat (formă prea îngustă sau neregulată)." };
}

/** Celula pentru schița clientului: coordonate normalizate (0…1), fără poziția reală a planului. */
export type SketchCell = { position: number; corners: [number, number][] };

/** Normalizează celulele: translație la 0 și scară la latura 1 (nicio coordonată reală nu ajunge la client). */
export function normalizeCells(cells: { position: number; corners: Pt[] }[]): SketchCell[] {
  const all = cells.flatMap((c) => c.corners);
  const minX = Math.min(...all.map((p) => p[0])), minY = Math.min(...all.map((p) => p[1]));
  const span = Math.max(...all.map((p) => p[0] - minX), ...all.map((p) => p[1] - minY)) || 1;
  return cells.map((c) => ({ position: c.position, corners: c.corners.map(([x, y]) => [Math.round(((x - minX) / span) * 1000) / 1000, Math.round(((y - minY) / span) * 1000) / 1000] as [number, number]) }));
}
