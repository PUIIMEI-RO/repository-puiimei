# ADR-017 — ECO-MORT: rezerva temporară din avans, decontare fără supliment, compensare

Data: 09.12.2026 · Stare: acceptat ca model pur (P4a din CP-GC01-20261208) · Teste: GC-10, GC-11 (model)

## Decizie
`src/lib/mortality-reserve.ts`, în bani, fără I/O:
- **Avans** = necesar de producție + rezervă temporară. Rezerva din politică doar dacă `ECO-MORT` e aprobată cu rată;
  azi politica e **nedecisă** → calculul automat întoarce „indisponibil” (nicio rată implicită inventată).
- **Registrul rezervei** (doar adăugare): constituită / utilizată (cost efectiv, o singură dată pe `costId`) / închisă.
  Costul peste rezervă = „neacoperit”, rămâne în economia gospodăriei, nu se cere clientului.
- **Decontarea finală**: total = kg livrate × preț contractual (+ componente aprobate), fără supliment de mortalitate;
  avansul creditat o dată; rest de plată = max(0, total − avans) — nu depinde de folosirea rezervei (GC-10: 1200 / 550 /
  650); avans > total → restituire autorizată; rezerva se închide la 0, fără reportare.
- **Compensarea** (GC-11): deficitul de pui se acoperă din alte loturi eligibile, în ordinea dată, parțial, la același
  preț / kg, trasabil pe lot; fără acceptarea versiunii curente a informării clientului → „indisponibil”.

## P4b (09.12.2026)
- Precomanda: căsuța opțională cu informarea `COMPENSATION_DISCLOSURE` → `preorder.compensationDisclosure {version, at}`
  (copiată și pe bucățile unei comenzi împărțite).
- Contractul (Art. 2): mortalitatea nu crește prețul; rezerva se închide la decontare; restituire dacă avansul depășește
  totalul; completarea doar cu acordul (versiunea acceptată).
- Admin › comanda: propunerea de completare (`src/server/compensation.ts`): loturi deschise, alt lot, același sezon,
  GEO-80 eligibile, cu locuri; preț = cel din contract; fără acord → „indisponibil”. Nu alocă nimic.

## Urmează
Legarea de decont (`settlement`), de avansul comenzii și de informarea acceptată la precomandă; alegerea loturilor
eligibile (GEO-80, sezon, capacitate); ecran pentru Admin. Rata rezervei, politica de restituire și livrările decalate
rămân decizii ale fondatorului / juridic / financiar.

## Actualizare 09.12.2026 (fondator): rezerva acoperă 5% mortalitate
- `MORTALITY_POLICY` e acum aprobată: `coveredMortalityPct: 5`.
- Rezerva = (pui + furaj) × 5 / 95 ≈ 5,26%, ca după 5% pierderi să rămână costul puilor comandați.
- Se adaugă la avans (`feedAdvance`: `reserveAmount`) și apare separat în precomandă și pe pagina comenzii.
- La final avansul se recalculează din costurile reale, iar diferența se scade din restul de plată (ADR-020). Nu
  există restituiri.

## Versiunea 2026-12-12 (fondator: „ajustează”)
- Rezerva acoperă **11%** mortalitate (11/89 ≈ 12,36% din pui + furaj), mortalitatea măsurată în seriile reale 2026
  (10–11%, `DATE-REALE-SERII-2026.md`). Versiunea 2026-12-09 acoperea 5%.
- **Fără retroactivitate în texte:** `mortalityPolicyAt(dată)` dă procentul în vigoare. Contractul arată procentul de
  la data versiunii lui, iar pagina comenzii pe cel de la data comenzii.
- Avansurile **neplătite** se calculează la afișare cu politica curentă. Datele de acum sunt fictive (DEMO). Un avans
  plătit rămâne suma plătită (`feedPayment.amount`), iar diferențele se scad din restul de plată la decont.
