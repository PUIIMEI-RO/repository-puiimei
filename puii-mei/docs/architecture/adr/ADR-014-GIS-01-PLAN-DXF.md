# ADR-014 — GIS-01: planul măsurat DXF, versiuni imutabile, sursa exactă a poziției gospodăriei

Data: 09.12.2026 · Stare: acceptat ca spike (P1b din CP-GC01-20261208) · Teste: GC-03

## Context
CP-GC01 G04 / GIS-01: planul gospodăriei vine dintr-o măsurătoare (DXF) cu sursă, CRS și versiune; poligoane, arii,
anexă la contract pe aceeași versiune; stocare privată; încărcare din teren de managerul local, aprobare. Fără migrare de
furnizor înainte de spike. As-built: zero cod DXF; suprafața era doar un număr declarat / măsurat manual; coordonatele
gospodăriei veneau din localitate (ADR-013, limită cunoscută).

## Decizie
- **Pur** (`src/lib/gis/`): cititor DXF ASCII minimal (LWPOLYLINE, POLYLINE; arcele, blocurile și DXF binar sunt
  refuzate / raportate, nu ghicite); geometrie plană (arie Gauss, centru, auto-intersecție, conținere, suprapunere cu
  atingerea pe margine permisă); Stereo70 → WGS84 fără dependențe (EPSG 9809 + Helmert EPSG:15995), **identic cu PROJ
  sub 1 cm** pe 6 puncte de referință din toată țara.
- **Import** (`importMeasurement`): CRS explicit (doar EPSG:3844), unități metri, exact o parcelă (`PARCELA`),
  țarcuri (`TARC`) închise, fără arce, fără auto-intersecții, în parcelă, fără suprapuneri, toate punctele în România după
  transformare (prinde și CRS-ul greșit). Diferența față de aria declarată > 5% = avertizare, nu blocare.
- **Persistență**: sursa DXF se păstrează privat (`files`, amprentă SHA-256), versiunea în `farm-land.measurements[]`
  (fără tabel nou: câmp în `extra`, fără migrare). Geometria unei versiuni nu se schimbă; doar starea:
  propusă → aprobată / respinsă; aprobarea alteia o face „înlocuită”.
- **Flux**: managerul local (doar în teritoriu) încarcă; adminul aprobă / respinge; aprobarea setează
  `farm.coordinates` = centrul parcelei și `coordinatesSource = { kind: "dxf", version }` și reia comenzile în așteptare
  (GEO-80 le poate găsi eligibile). Anexa de tipărit `/admin/gospodarii/[slug]/plan/[v]`: plan la scară + tabel de arii +
  CRS + transformare + amprentă.

## Limite (deschise)
- Doar Stereo70 cu transformarea EPSG:15995 (~3 m). Pentru precizie cadastrală: TransDatRO (grilă) — de decis.
- Aria se calculează în planul Stereo70 (factor de scară ~0,9997–1,0003: eroare de arie sub 0,1%).
- Contractul nu are încă generare automată; anexa e pagină de tipărit; legarea semnăturii de versiune rămâne la P7 / legal.
- Planul nu alimentează încă editorul de țarcuri / rotația (P2 G05).
