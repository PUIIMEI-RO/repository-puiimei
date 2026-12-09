# ADR-024 – G05: traseul simulat al țarcului și mutarea la confirmare

Data: 09.12.2026 · Stare: propus (PR) · Cod: `src/lib/gis/pen-circuit.ts`, `src/lib/rotation.ts`

## Context (fondator, 09.12.2026)
- La înregistrarea gospodăriei se măsoară câteva puncte și se stabilește zona fiecărui țarc.
- Platforma simulează poziția țarcului în interiorul conturului măsurat și o proiectează ca traseu.
- La confirmarea jurnalului, țarcul trece pe următoarea poziție simulată.
- Managerul verifică traseul din teren față de cel proiectat, din ziua 1 până se închide circuitul.
- Zona se marchează în teren, pentru ghidaj.

## Decizie
- `simulateCircuit(zonă)`: cele 14 amplasamente sunt un bloc de 2 × 7 celule egale, parcurse în inel (rândul A 1→7,
  rândul B 8→14). Fiecare amplasament e lipit de următorul, iar 14 e lipit de 1 (GC08-01). Cum se caută:
  - orientarea vine din laturile conturului;
  - se pornește de la cea mai mare celulă (√(arie / 14)) și se micșorează până încape întreg blocul în contur
    (`within`), pe o grilă de deplasări;
  - zonele prea mici sau prea înguste întorc un motiv explicit; nu se inventează nimic.
- Calculul e determinist, din planul aprobat. Nu se stochează: se recalculează la afișare.
- `nextPosition`: în ziua pornirii, țarcul e pe amplasamentul 1. Fiecare mutare confirmată în jurnal îl duce pe
  următorul, iar după 14 urmează 1. Serverul calculează poziția, iar pe același țarc se poate confirma o singură mutare
  pe zi. Înlocuiește regula după calendar ((ziua − 1) mod 14) + 1: o zi fără mutare nu mai sare peste o poziție.
- Managerul vede, pe pagina gospodăriei, secțiunea „Traseul țarcurilor”:
  - planul aprobat, cu cele 14 celule și poziția curentă pe fiecare țarc;
  - mutările confirmate, din 14;
  - traseul confirmat (de ex. 2 → 3 → …);
  - mutările lipsă față de zilele de mutare.
- După 14 mutări (circuit închis), managerul confirmă „Traseu verificat în teren”. Confirmarea e o intrare de jurnal
  `verificare-traseu`, una singură pe țarc, cu audit.
- Clientul vede o schiță a traseului țarcurilor lui, cu poziția de azi. Celulele sunt normalizate (0…1), fără hartă și
  fără coordonate reale (C03).
- Adminul vede traseul simulat și în anexa planului.

## Rămâne
- Marcarea zonei în teren e un pas fizic. Momentan nu are o confirmare separată în platformă: e inclusă în nota
  verificării.
- Planul cu forme foarte neregulate: altă dispunere (de ex. 14 celule în „L”), dacă va fi nevoie.
