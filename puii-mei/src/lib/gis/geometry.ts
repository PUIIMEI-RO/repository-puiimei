/** Geometrie plană pură pentru planuri măsurate (metri, sistem proiectat). */
export type Pt = [number, number];

/** Aria cu formula lui Gauss (shoelace), în m², mereu pozitivă. */
export function area(poly: Pt[]): number {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

export function centroid(poly: Pt[]): Pt {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length];
    const k = x1 * y2 - x2 * y1;
    a += k; cx += (x1 + x2) * k; cy += (y1 + y2) * k;
  }
  return [cx / (3 * a), cy / (3 * a)];
}

const orient = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/** Segmentele [a,b] și [c,d] se intersectează propriu (nu doar se ating la capete / colinear pe margine). */
function properCross(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  const eps = 1e-9;
  const o1 = orient(a, b, c), o2 = orient(a, b, d), o3 = orient(c, d, a), o4 = orient(c, d, b);
  return ((o1 > eps && o2 < -eps) || (o1 < -eps && o2 > eps)) && ((o3 > eps && o4 < -eps) || (o3 < -eps && o4 > eps));
}

export function selfIntersects(poly: Pt[]): boolean {
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(i - j) <= 1 || (i === 0 && j === n - 1)) continue;
      if (properCross(poly[i], poly[(i + 1) % n], poly[j], poly[(j + 1) % n])) return true;
    }
  }
  return false;
}

/** Punct strict în interior (ray casting); punctele de pe margine contează ca „în interior sau pe margine”. */
export function contains(poly: Pt[], p: Pt): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (Math.abs(orient(poly[j], poly[i], p)) < 1e-9 && Math.min(xi, xj) - 1e-9 <= p[0] && p[0] <= Math.max(xi, xj) + 1e-9 && Math.min(yi, yj) - 1e-9 <= p[1] && p[1] <= Math.max(yi, yj) + 1e-9) return true;
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function edgesCross(a: Pt[], b: Pt[]): boolean {
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < b.length; j++)
      if (properCross(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length])) return true;
  return false;
}

/** `inner` e în întregime în `outer` (atingerea marginii e permisă). */
export function within(inner: Pt[], outer: Pt[]): boolean {
  return inner.every((p) => contains(outer, p)) && !edgesCross(inner, outer);
}

/** Două poligoane se suprapun cu arie (atingerea pe margine / colț NU e suprapunere: țarcuri lipite). */
export function overlaps(a: Pt[], b: Pt[]): boolean {
  if (edgesCross(a, b)) return true;
  const strictlyInside = (poly: Pt[], p: Pt) => contains(poly, p) && !onBoundary(poly, p);
  if (a.some((p) => strictlyInside(b, p)) || b.some((p) => strictlyInside(a, p))) return true;
  // Poligoane identice / suprapuse exact pe vârfuri: centrul unuia în celălalt.
  const ca = centroid(a), cb = centroid(b);
  return (contains(b, ca) && !onBoundary(b, ca)) || (contains(a, cb) && !onBoundary(a, cb));
}

function onBoundary(poly: Pt[], p: Pt): boolean {
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if (Math.abs(orient(a, b, p)) < 1e-9 && Math.min(a[0], b[0]) - 1e-9 <= p[0] && p[0] <= Math.max(a[0], b[0]) + 1e-9 && Math.min(a[1], b[1]) - 1e-9 <= p[1] && p[1] <= Math.max(a[1], b[1]) + 1e-9) return true;
  }
  return false;
}
