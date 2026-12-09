/**
 * Stereo70 (EPSG:3844, Pulkovo 1942(58) / Stereo70) → WGS84, pur, fără dependențe (GIS-01, P1b).
 * Proiecția: „Oblique Stereographic” (EPSG 9809, IOGP Guidance Note 7-2) pe elipsoidul Krasovsky 1940,
 * φ0 = 46°, λ0 = 25°, k0 = 0,99975, FE = FN = 500 000 m. Datum: Helmert cu 7 parametri, convenția „coordinate frame”,
 * transformarea EPSG „Pulkovo 1942(58) to WGS 84 (19)” (precizie declarată ~3 m) — aceeași pe care o alege PROJ.
 * Testele compară cu PROJ/pyproj (valori fixate în test). Pentru cadastru exact (TransDatRO) se schimbă doar `HELMERT_19`.
 */
const KRASS = { a: 6378245, f: 1 / 298.3 };
const WGS84 = { a: 6378137, f: 1 / 298.257223563 };
const ARCSEC = Math.PI / 648000;
export const HELMERT_19 = { tx: 2.329, ty: -147.042, tz: -92.08, rx: 0.309, ry: -0.325, rz: -0.497, ppm: 5.69, id: "EPSG:15995 (Pulkovo 1942(58) to WGS 84 (19))" };
export const STEREO70 = { epsg: 3844, lat0: 46, lon0: 25, k0: 0.99975, fe: 500000, fn: 500000 } as const;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Inversa proiecției stereografice oblice (EPSG 9809) → φ, λ pe Krasovsky (radiani). */
function stereoInverse(E: number, N: number): { phi: number; lam: number } {
  const { a, f } = KRASS;
  const e2 = f * (2 - f), e = Math.sqrt(e2);
  const phi0 = rad(STEREO70.lat0), lam0 = rad(STEREO70.lon0), k0 = STEREO70.k0;
  const s0 = Math.sin(phi0);
  const rho0 = (a * (1 - e2)) / Math.pow(1 - e2 * s0 * s0, 1.5);
  const nu0 = a / Math.sqrt(1 - e2 * s0 * s0);
  const R = Math.sqrt(rho0 * nu0);
  const n = Math.sqrt(1 + (e2 * Math.cos(phi0) ** 4) / (1 - e2));
  const S1 = (1 + s0) / (1 - s0);
  const S2 = (1 - e * s0) / (1 + e * s0);
  const w1 = Math.pow(S1 * Math.pow(S2, e), n);
  const sinChi00 = (w1 - 1) / (w1 + 1);
  const c = ((n + s0) * (1 - sinChi00)) / ((n - s0) * (1 + sinChi00));
  const w2 = c * w1;
  const chi0 = Math.asin((w2 - 1) / (w2 + 1));
  const dE = E - STEREO70.fe, dN = N - STEREO70.fn;
  const g = 2 * R * k0 * Math.tan(Math.PI / 4 - chi0 / 2);
  const h = 4 * R * k0 * Math.tan(chi0) + g;
  const i = Math.atan(dE / (h + dN));
  const j = Math.atan(dE / (g - dN)) - i;
  const chi = chi0 + 2 * Math.atan((dN - dE * Math.tan(j / 2)) / (2 * R * k0));
  const Lam = j + 2 * i + lam0;
  const lam = (Lam - lam0) / n + lam0;
  const psi = (0.5 * Math.log((1 + Math.sin(chi)) / (c * (1 - Math.sin(chi))))) / n;
  let phi = 2 * Math.atan(Math.exp(psi)) - Math.PI / 2;
  for (let k = 0; k < 20; k++) {
    const sp = Math.sin(phi);
    const psiI = Math.log(Math.tan(phi / 2 + Math.PI / 4) * Math.pow((1 - e * sp) / (1 + e * sp), e / 2));
    const next = phi - ((psiI - psi) * Math.cos(phi) * (1 - e2 * sp * sp)) / (1 - e2);
    if (Math.abs(next - phi) < 1e-14) { phi = next; break; }
    phi = next;
  }
  return { phi, lam };
}

function toGeocentric(phi: number, lam: number, ell: { a: number; f: number }) {
  const e2 = ell.f * (2 - ell.f);
  const nu = ell.a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
  return { X: nu * Math.cos(phi) * Math.cos(lam), Y: nu * Math.cos(phi) * Math.sin(lam), Z: nu * (1 - e2) * Math.sin(phi) };
}

function fromGeocentric(X: number, Y: number, Z: number, ell: { a: number; f: number }) {
  const e2 = ell.f * (2 - ell.f);
  const p = Math.hypot(X, Y);
  let phi = Math.atan2(Z, p * (1 - e2));
  for (let k = 0; k < 20; k++) {
    const nu = ell.a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
    const h = p / Math.cos(phi) - nu;
    const next = Math.atan2(Z, p * (1 - (e2 * nu) / (nu + h)));
    if (Math.abs(next - phi) < 1e-14) { phi = next; break; }
    phi = next;
  }
  return { phi, lam: Math.atan2(Y, X) };
}

/** Stereo70 (E = x est, N = y nord, metri) → WGS84 (grade). */
export function stereo70ToWgs84(E: number, N: number, helmert = HELMERT_19): { lat: number; lng: number } {
  const { phi, lam } = stereoInverse(E, N);
  const { X, Y, Z } = toGeocentric(phi, lam, KRASS);
  const rx = helmert.rx * ARCSEC, ry = helmert.ry * ARCSEC, rz = helmert.rz * ARCSEC, m = 1 + helmert.ppm * 1e-6;
  // Convenția „coordinate frame rotation” (EPSG 1032).
  const X2 = helmert.tx + m * (X + rz * Y - ry * Z);
  const Y2 = helmert.ty + m * (-rz * X + Y + rx * Z);
  const Z2 = helmert.tz + m * (ry * X - rx * Y + Z);
  const g = fromGeocentric(X2, Y2, Z2, WGS84);
  return { lat: deg(g.phi), lng: deg(g.lam) };
}
