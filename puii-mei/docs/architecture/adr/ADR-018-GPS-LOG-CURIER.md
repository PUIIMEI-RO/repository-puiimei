# ADR-018 — GPS-LOG: poziția curierului la evenimente și la cerere autorizată, fără urmărire continuă

Data: 09.12.2026 · Stare: acceptat (P5a din CP-GC01-20261208) · Teste: GC-12

## Context
CP-GC01 §9 GPS-LOG: poziție la preluarea QR, la fiecare predare și la interogare autorizată în timpul transportului
activ; oră, precizie, actor, sursă, stare; „proaspăt” / „ultim cunoscut (ora)” / „indisponibil”; nicio poziție simulată.
As-built: coordonatele (opționale) se salvau la pornire, încărcare, predare, final, fără precizie; nicio cerere la
distanță; afișarea nu distingea vechimea.

## Decizie
- Pur `src/lib/gps-log.ts`: politica `GPS-LOG@2026-12-09` (proaspăt ≤ 5 min, cererea expiră în 10 min), `validFix`
  (fără 0,0 / NaN), `lastFix` din jurnalul turei, `fixState`, `requestState`.
- Jurnalul turei păstrează doar coordonate valide, plus precizia (`accuracy`) la încărcare, predare și cerere.
- Adminul cere poziția din pagina turei (doar tura „în curs”); curierul vede cererea și trimite poziția telefonului o
  singură dată, în prim-plan (Geolocation API), sau „Nu pot trimite”. Fără coordonate valide nu se salvează nimic.
- Adminul vede: proaspătă / ultima cunoscută (cu vârsta, ora, sursa, precizia, link hartă) / indisponibilă; starea cererii.

## Deschise
Managerul atribuit și clientul (doar transportul lui, date minime) — încă nu; ținerea în fundal nu e posibilă fiabil
pe web (spike: doar prim-plan; pentru fundal → aplicație nativă / PWA cu limitări, de decis); temperatura din senzor
nevalidată; harta pe 4 niveluri (rețea → regiune → gospodărie → țarc) = P5b.
