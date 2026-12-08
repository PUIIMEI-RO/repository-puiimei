# ADR-013 — GEO-80: eligibilitate geodezică, aplicată pe server, fail closed

Data: 08.12.2026 · Stare: acceptat (P1a din CP-GC01-20261208) · Teste: GC-09

## Context
CP-GC01 §9: raza internă de 80 km se măsoară **în linie dreaptă (geodezic)**, limita inclusă, calculată pe server la
ofertare / rezervare / confirmare / alocare / realocare / schimbare de adresă; fără coordonate verificate → „nedeterminat”,
nu eligibil automat; distanța rutieră rămâne separată (logistică, kg·km, ETA). As-built la a71b3b2: `distance-rule.ts`
folosea km **rutieri** și era apelat **doar în simulare** — fluxul real (precomandă, alocare, Admin) nu aplica nicio limită.

## Decizie
- `src/lib/geo-eligibility.ts` (pur): distanța Vincenty pe elipsoidul WGS84, decizia `eligibil | peste-limita |
  nedeterminat`, politica versionată `GEO-80@2026-12-08` (80 km). Coordonatele trebuie să fie numerice, în România și
  neaproximative (punctele „aproximative” din geocodarea pe județ sunt refuzate).
- `src/server/geo-eligibility.ts`: sursa gospodăriei = **doar** `farm.coordinates`; destinația = pinul clientului;
  ridicarea personală = gospodăria (0 km).
- Aplicare: alocarea automată (precomandă nouă, împărțire, comenzi în așteptare) ia doar loturi eligibile; decizia se
  recalculează la scriere și se păstrează pe comandă (`preorder.geo`, cu politica și ora); fără lot eligibil, motivul se
  păstrează pe comandă; alocarea manuală din Admin e refuzată la fel. Detaliile comenzii (Admin) arată decizia.
- Simularea păstrează modelul ei sintetic (`distance-rule.ts`), marcat ca nefolosit pentru eligibilitate.

## Limite cunoscute (rămân deschise)
- **Coordonatele gospodăriei** vin azi din aprobarea partenerului (geocodarea localității, nu poarta gospodăriei).
  Măsurătoarea DXF (GIS-01, P1b) devine sursa exactă. Gospodăriile fără coordonate nu primesc comenzi cu livrare.
- Schimbarea adresei după alocare nu există încă în aplicație; când apare, trebuie să reevalueze GEO-80 (GC-17).
- Pragul în MASTER (editare versionată) și validarea juridică a razei de 100 km / regim de vânzare: neîncepute;
  CP-GC01 ține live-ul blocat până la clarificare.
