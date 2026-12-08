/**
 * GEO-80 (CP-GC01 §9, GC-09): eligibilitatea comercială = distanța GEODEZICĂ (linie dreaptă pe elipsoidul WGS84)
 * gospodărie → destinație ≤ 80 km, limita inclusă. Distanța rutieră NU decide eligibilitatea (rămâne pentru
 * logistică / kg·km / ETA). Fără coordonate verificate → „nedeterminat”, niciodată eligibil automat (fail closed).
 * Funcții pure; aplicarea e pe server (`src/server/geo-eligibility.ts`).
 */

/** Politica versionată (pragul îl va gestiona MASTER; schimbarea lui nu atinge deciziile deja înregistrate). */
export const GEO_POLICY = { id: "GEO-80", version: "2026-12-08", limitKm: 80, metric: "geodezic-wgs84" } as const;
export type GeoPolicy = { id: string; version: string; limitKm: number; metric: string };

export type GeoStatus = "eligibil" | "peste-limita" | "nedeterminat";
export interface GeoPoint {
  lat: number;
  lng: number;
}
export interface GeoDecision {
  status: GeoStatus;
  /** Distanța geodezică în km (3 zecimale), doar când ambele puncte sunt valide. */
  distanceKm: number | null;
  reason: string;
  policy: string;
}

/** Coordonate valide și în România (aceeași cutie ca hărțile). Punctele aproximative nu sunt acceptate. */
export function validPoint(p: unknown): p is GeoPoint {
  if (!p || typeof p !== "object") return false;
  const { lat, lng, approx } = p as { lat?: unknown; lng?: unknown; approx?: unknown };
  if (approx === true) return false;
  if (typeof lat !== "number" || typeof lng !== "number" || !Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  return lat > 43.5 && lat < 48.4 && lng > 20.2 && lng < 29.8;
}

const A = 6378137; // WGS84
const F = 1 / 298.257223563;
const B = A * (1 - F);
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Distanța geodezică WGS84 (Vincenty, problema inversă), în km. Precizie sub-milimetrică pentru distanțe regionale. */
export function geodesicKm(a: GeoPoint, b: GeoPoint): number {
  const L = rad(b.lng - a.lng);
  const U1 = Math.atan((1 - F) * Math.tan(rad(a.lat)));
  const U2 = Math.atan((1 - F) * Math.tan(rad(b.lat)));
  const sinU1 = Math.sin(U1), cosU1 = Math.cos(U1), sinU2 = Math.sin(U2), cosU2 = Math.cos(U2);
  let lambda = L;
  let sinSigma = 0, cosSigma = 0, sigma = 0, cos2Alpha = 0, cos2SigmaM = 0;
  for (let i = 0; i < 200; i++) {
    const sinL = Math.sin(lambda), cosL = Math.cos(lambda);
    sinSigma = Math.hypot(cosU2 * sinL, cosU1 * sinU2 - sinU1 * cosU2 * cosL);
    if (sinSigma === 0) return 0;
    cosSigma = sinU1 * sinU2 + cosU1 * cosU2 * cosL;
    sigma = Math.atan2(sinSigma, cosSigma);
    const sinAlpha = (cosU1 * cosU2 * sinL) / sinSigma;
    cos2Alpha = 1 - sinAlpha * sinAlpha;
    cos2SigmaM = cos2Alpha === 0 ? 0 : cosSigma - (2 * sinU1 * sinU2) / cos2Alpha;
    const C = (F / 16) * cos2Alpha * (4 + F * (4 - 3 * cos2Alpha));
    const prev = lambda;
    lambda = L + (1 - C) * F * sinAlpha * (sigma + C * sinSigma * (cos2SigmaM + C * cosSigma * (-1 + 2 * cos2SigmaM ** 2)));
    if (Math.abs(lambda - prev) < 1e-12) break;
  }
  const u2 = (cos2Alpha * (A * A - B * B)) / (B * B);
  const AA = 1 + (u2 / 16384) * (4096 + u2 * (-768 + u2 * (320 - 175 * u2)));
  const BB = (u2 / 1024) * (256 + u2 * (-128 + u2 * (74 - 47 * u2)));
  const dSigma = BB * sinSigma * (cos2SigmaM + (BB / 4) * (cosSigma * (-1 + 2 * cos2SigmaM ** 2) - (BB / 6) * cos2SigmaM * (-3 + 4 * sinSigma ** 2) * (-3 + 4 * cos2SigmaM ** 2)));
  return (B * AA * (sigma - dSigma)) / 1000;
}

/** Punctul aflat la `km` pe azimutul `bearingDeg` (Vincenty, problema directă). Folosit la teste și la verificări. */
export function destinationPoint(a: GeoPoint, bearingDeg: number, km: number): GeoPoint {
  const s = km * 1000, alpha1 = rad(bearingDeg);
  const sinA1 = Math.sin(alpha1), cosA1 = Math.cos(alpha1);
  const tanU1 = (1 - F) * Math.tan(rad(a.lat)), cosU1 = 1 / Math.sqrt(1 + tanU1 * tanU1), sinU1 = tanU1 * cosU1;
  const sigma1 = Math.atan2(tanU1, cosA1);
  const sinAlpha = cosU1 * sinA1, cos2Alpha = 1 - sinAlpha * sinAlpha;
  const u2 = (cos2Alpha * (A * A - B * B)) / (B * B);
  const AA = 1 + (u2 / 16384) * (4096 + u2 * (-768 + u2 * (320 - 175 * u2)));
  const BB = (u2 / 1024) * (256 + u2 * (-128 + u2 * (74 - 47 * u2)));
  let sigma = s / (B * AA), cos2SigmaM = 0, sinSigma = 0, cosSigma = 0;
  for (let i = 0; i < 200; i++) {
    cos2SigmaM = Math.cos(2 * sigma1 + sigma);
    sinSigma = Math.sin(sigma);
    cosSigma = Math.cos(sigma);
    const dSigma = BB * sinSigma * (cos2SigmaM + (BB / 4) * (cosSigma * (-1 + 2 * cos2SigmaM ** 2) - (BB / 6) * cos2SigmaM * (-3 + 4 * sinSigma ** 2) * (-3 + 4 * cos2SigmaM ** 2)));
    const prev = sigma;
    sigma = s / (B * AA) + dSigma;
    if (Math.abs(sigma - prev) < 1e-12) break;
  }
  const x = sinU1 * sinSigma - cosU1 * cosSigma * cosA1;
  const lat2 = Math.atan2(sinU1 * cosSigma + cosU1 * sinSigma * cosA1, (1 - F) * Math.hypot(sinAlpha, x));
  const lambda = Math.atan2(sinSigma * sinA1, cosU1 * cosSigma - sinU1 * sinSigma * cosA1);
  const C = (F / 16) * cos2Alpha * (4 + F * (4 - 3 * cos2Alpha));
  const L = lambda - (1 - C) * F * sinAlpha * (sigma + C * sinSigma * (cos2SigmaM + C * cosSigma * (-1 + 2 * cos2SigmaM ** 2)));
  return { lat: deg(lat2), lng: a.lng + deg(L) };
}

/**
 * Decizia GEO-80 pentru o pereche gospodărie → destinație. Ridicarea personală are destinația = gospodăria (0 km).
 * Lipsa sau invaliditatea oricărei coordonate dă „nedeterminat”.
 */
export function evaluateGeo(input: { farm: unknown; destination: unknown; pickup?: boolean }, policy: GeoPolicy = GEO_POLICY): GeoDecision {
  const tag = `${policy.id}@${policy.version}`;
  if (input.pickup) return { status: "eligibil", distanceKm: 0, reason: "ridicare din gospodărie", policy: tag };
  if (!validPoint(input.farm)) return { status: "nedeterminat", distanceKm: null, reason: "gospodăria nu are coordonate verificate", policy: tag };
  if (!validPoint(input.destination)) return { status: "nedeterminat", distanceKm: null, reason: "adresa de livrare nu are coordonate verificate", policy: tag };
  const raw = geodesicKm(input.farm, input.destination);
  const km = Math.round(raw * 1000) / 1000; // afișare / audit; decizia folosește valoarea exactă
  // Toleranță 1 mm: erorile de virgulă mobilă nu pot face ca limita exactă să pice.
  return raw <= policy.limitKm + 1e-6
    ? { status: "eligibil", distanceKm: km, reason: `${km} km ≤ ${policy.limitKm} km`, policy: tag }
    : { status: "peste-limita", distanceKm: km, reason: `${km} km > ${policy.limitKm} km`, policy: tag };
}
