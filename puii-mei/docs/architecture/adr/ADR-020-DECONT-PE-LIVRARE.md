# ADR-020 – Decont pe livrare (C04, CP-GC08 / GC08-06)

Data: 09.12.2026 · Stare: propus (PR draft) · Cod: `src/lib/delivery-settlement.ts`

## Decizie
- Valoarea fiecărei livrări = grame livrate × preț contractual / kg (în bani, întregi).
- Avansul se creditează proporțional cu puii livrați, cumulat: ⌊avans × pui livrați cumulat / pui comandați⌋,
  minus creditul anterior. Suma creditelor nu depășește avansul și nu cumulează erori de rotunjire.
- Avansul se creditează o singură dată; regularizarea finală creditează doar restul (ex. pui nelivrați) și
  compară totalul livrat cu avansul.
- Idempotent pe `deliveryId`. Fără registru nou: ECO-MORT (ADR-017) rămâne sursa pentru rezervă și decontarea finală.

## Exemplu GC08-06 (testat)
10 pui, 30 lei/kg, avans 450 → L1: 8 pui / 28 kg = 840, credit 360, sold 480; L2: 2 pui / 7 kg = 210, credit 90,
sold 120; total 1050.

## Legare (09.12.2026)
- `orderSettlementView` (pur): fără colet cântărit și predat → doar estimare; cu colet → decont pe livrare;
  comanda „livrată” + primire confirmată → decont final. Avansul se creditează doar dacă e confirmat „primit”.
- Afișat pe `/comanda/[token]` (secțiunea „Livrarea”) și pe `/admin/comenzi/[number]` („Plăți”); E2E `decont-livrare`.
- O parte de comandă împărțită are colet și avans proprii, deci decontul se face pe fiecare parte.

## Regula fondatorului (09.12.2026): fără restituiri, avans recalculat
- Modelul de avans: la început clientul plătește puii de o zi și furajul estimat, cu un procent în plus pentru
  mortalitate.
- Avansul nu poate depăși suma finală și nu există sume de restituit. Diferențele se compensează automat în restul de
  plată, iar decontul le arată.
- Livrarea care încheie comanda primește tot avansul necreditat (`lastDeliveryId`). Exemplu: 8 din 10 pui, 28 kg ×
  30 = 840, minus 450 → **390 de plată**, o singură dată, fără regularizare ulterioară.
- `realAdvance`: avansul real se calculează din cheltuielile CONFIRMATE ale lotului (pui, furaj, transport), împărțite
  proporțional cu puii comandați activi ai lotului. Decontul arată recalcularea:
  - avansul real;
  - avansul plătit;
  - diferența scăzută din rest.
  Plata finală rămâne valoarea livrată − avansul plătit. Ce trece peste avansul plătit nu se cere clientului (ECO-MORT)
  și apare doar în Admin.
- Un credit peste valoare (`refundBani` > 0) e tratat ca anomalie de date, de verificat în Admin. Clientului nu i se
  afișează nimic de restituit.
- Contractul, Art. 2, descrie acum recalcularea.

## Rămâne
- Mai multe livrări pentru aceeași parte (de ex. completare din alt lot): modelul le suportă, dar fluxul de colete are
  azi un singur colet pe comandă.
- Procentul pentru mortalitate din avans (ECO-MORT `rateBps`): valoarea nu e încă stabilită.
- Cantitatea de furaj în kg pe factură (azi se folosește suma confirmată pe factură).
