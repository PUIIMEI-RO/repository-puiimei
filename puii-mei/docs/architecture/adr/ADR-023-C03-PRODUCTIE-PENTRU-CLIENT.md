# ADR-023 – C03: proiecția producției pentru client (fără coordonate, mortalitate reală, furaj fără cost)

Data: 09.12.2026 · Stare: propus (PR) · Cod: `src/lib/production-view.ts`

## Context
CP-GC08 C03 / GC08-05 cer trei lucruri:
- clientul vede toate loturile și fotografiile autorizate, mortalitatea reală a lotului și efectul pe comanda proprie
  (nu datele altor clienți), plus tipul și consumul de furaj, fără costuri;
- nu se expun coordonate exacte, costuri sau alte comenzi.

Până acum, pagina comenzii arăta harta traseului țarcurilor din coordonatele GPS ale notărilor vechi, iar jurnalul
venea cu toate câmpurile.

## Decizie
- `clientJournal`: jurnalul ajunge la client fără `lat` / `lng` și cu autorul „Gospodarul” (fără e-mailuri interne). Se
  aplică pe pagina comenzii și în telecomanda clientului (`clientRemote`).
- Harta traseului țarcurilor (coordonate) a fost scoasă din pagina clientului. Poziția zilnică rămâne vizibilă ca
  „poziția X din 14”, adică declarativ (G05).
- `mortalityView`: pierderile notate în tot lotul (număr și %) și efectul estimat pe comanda proprie. Pierderile pe un
  țarc se împart proporțional cu puii comenzii din acel țarc; cele fără țarc, proporțional cu puii comenzii din lot. Se
  arată doar numere agregate, fără alte comenzi. Clientul vede că efectul e acoperit de rezerva pentru mortalitate
  (până la 5%).
- `feedView`: tipul de furaj al lotului și numărul de hrăniri notate. Nu se afișează niciun cost.
- Clientul nu editează jurnalul. Corecțiile rămân în sarcina gospodarului și a adminului.

## Rămâne
- Compoziția furajului, declarată pe lot (azi există doar tipul).
- Corecțiile jurnalului versionate: originalul plus corecția aprobată, fără ștergere.
- Timeline estimat vs confirmat și calendarul zilnic interactiv.
