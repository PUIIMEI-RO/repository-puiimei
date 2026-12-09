# ADR-020 – Decont pe livrare (C04, CP-GC08 / GC08-06)

Data: 09.12.2026 · Stare: propus (PR draft) · Cod: `src/lib/delivery-settlement.ts`

## Decizie
- Valoarea fiecărei livrări = grame livrate × preț contractual / kg (în bani, întregi).
- Avansul se creditează proporțional cu puii livrați, cumulat: ⌊avans × pui livrați cumulat / pui comandați⌋,
  minus creditul anterior. Suma creditelor nu depășește avansul și nu cumulează erori de rotunjire.
- Avansul se creditează o singură dată; regularizarea finală creditează doar restul (ex. pui nelivrați) și
  compară totalul livrat cu avansul. Diferența negativă intră în restituire autorizată, nu în sold negativ.
- Idempotent pe `deliveryId`. Fără registru nou: ECO-MORT (ADR-017) rămâne sursa pentru rezervă și decontarea finală.

## Exemplu GC08-06 (testat)
10 pui, 30 lei/kg, avans 450 → L1: 8 pui / 28 kg = 840, credit 360, sold 480; L2: 2 pui / 7 kg = 210, credit 90,
sold 120; total 1050.

## Rămâne
Legarea la fluxul de livrare și la pagina comenzii (pasul următor), după unirea #168.
