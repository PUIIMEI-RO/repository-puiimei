# ADR-016 — Echipamente, incidente corective și blocări de capacitate fără suprarezervare

Data: 09.12.2026 · Stare: acceptat (P3a din CP-GC01-20261208) · Teste: GC-07, GC-08 (parțial), G07 (calcul)

## Context
CP-GC01 §5–6 (G06/G07): inventar cu ID permanent, proprietar ≠ finanțator ≠ utilizator; incident corectiv raport →
evaluare → soluție → verificare → închidere autorizată; un incident critic blochează capacitatea afectată, NU anulează
comenzi, reactivare doar după verificare; capacitate teoretică / operațională / comercială distincte, niciodată negativă;
cereri simultane fără suprarezervare. As-built: nimic despre echipamente; capacitatea = `totalBirds` + registrul de locuri.

## Decizie
- Pur: `src/lib/equipment.ts` (categorii cu „critic” și scop țarc / gospodărie — politică `G06-ECHIPAMENTE`, de mutat în
  MASTER; fluxul incidentului cu rolurile permise, închiderea doar de admin, din „verificare”, cu notă),
  `src/lib/capacity.ts` (teoretică = floor(m² × 22 kg / kg viu), operațională = min(limite cunoscute), comercială =
  max(0, …); lipsă = null, nu 0).
- Registrul de locuri primește `holds` separat de comenzi (`applyHold` / `releaseHold` în `seats-core.ts`): blocarea ia
  doar locuri libere (deficitul se raportează), rezervările noi țin cont de ea, reconcilierea nu o atinge; totul în
  aceeași tranzacție cu blocare pe rând ca rezervările (`holdSeats` / `releaseSeatHold`). Loturile expun `heldBirds`,
  scăzut din locurile vândabile.
- Server (`src/server/equipment.ts`): raportul unui incident critic (sau urgent pe echipament critic) blochează imediat
  locurile libere pe loturile deschise ale gospodăriei (40 pentru un echipament de țarc, tot pentru unul de gospodărie);
  închiderea ridică blocarea, repune echipamentul în funcțiune și reia comenzile în așteptare.
- Date: tabele noi `productie.equipment`, `productie.equipment_incidents` (turn v4, idempotent), index pe `farmSlug`.
- UI: managerul local (inventar, raport, pașii până la verificare), gospodarul (`/cont/gospodar/echipamente`, raport),
  adminul (inventar, închidere și reactivare).

## Deschise
Pragurile de aprobare, SLA, mentenanța preventivă (intervale, sarcini), costuri / amortizare, documentele echipamentului
(factură, garanție), dovada foto la raport (azi în jurnal), resursele comune (apă, frig, sacrificare) în capacitatea
operațională, calendarul viitor și estimarea anuală.
