# ADR-022 – C02: contractul ca fotografie versionată, separat pe gospodărie

Data: 09.12.2026 · Stare: propus (PR) · Cod: `src/lib/contract-snapshot.ts`, `src/server/contract.ts`
(ADR-020 = C04 decont, ADR-021 = C05 dovezi; ambele în PR-uri deschise.)

## Context
CP-GC08 C02 / GC08-02 / GC08-04 cer două lucruri:
- O comandă contractuală pe gospodărie: un coș comun e posibil, dar contractul, avansul, livrările și regularizarea sunt
  separate pe gospodărie.
- Contractele păstrează versiunea de preț și de adresă, istoricul nu se suprascrie, iar gospodăria contractuală nu se
  înlocuiește în tăcere.

Până acum pagina contractului se genera din datele curente.

## Decizie
- Fiecare comandă (și fiecare parte a unei comenzi împărțite) are `contractVersions`, o listă în care doar se adaugă.
  Fiecare versiune conține:
  - `inputs`: exact câmpurile din textul contractului, adică clientul, gospodăria, lotul, prețul / kg, totalul
    estimat, avansul, datele de plată, zona și adresa;
  - `template`: versiunea modelului de contract;
  - `hash`: SHA-256 al JSON-ului canonic;
  - motivul, autorul și ora.
- Contractul se îngheață automat la alocare (`assign`); împărțirea pe gospodării produce câte un contract pe parte.
  Realocarea manuală din Admin adaugă o versiune doar dacă s-a schimbat ceva, deci operația e idempotentă.
- Substituirea gospodăriei pe o comandă care are deja contract cere motiv scris (minim 10 caractere), se marchează
  „realocare” și clientul e anunțat („contract-modificat”). Fără motiv, nimic nu se schimbă (verificarea se face
  înainte de orice scriere).
- Paginile contractului (client, cont client, Admin) afișează ultima versiune înghețată, cu numărul și amprenta ei, plus
  istoricul versiunilor. O comandă nealocată arată „versiune provizorie”.

## Maparea C02 existentă
- Împărțirea în părți (`splitPreorder`): fiecare parte are gospodăria, avansul, livrarea și pagina ei. Acesta e coșul
  comun, cu contracte separate (GC08-02).
- Rezervarea locurilor în registrul lotului e atomică (CG-04). GEO-80 se verifică la fiecare alocare.

## Coșul în checkout cu locuri ținute (GC08-03, 09.12.2026)
- Când comanda nu încape într-o singură gospodărie, „Vezi propunerea” creează **coșul** (`preorder.cart`): propunerea pe
  gospodării (loturi eligibile GEO-80). Pe fiecare lot, locurile se țin 15 minute (`checkoutHolds` în registrul lotului).
- Hold-ul se pune pe TOATE loturile coșului într-o singură tranzacție. Registrele se blochează în ordinea codurilor,
  deci fără interblocări. Dacă un lot nu mai are loc, nu rămâne niciun hold, iar planul se recalculează (de cel mult 3
  ori).
- Locurile ținute se scad din locurile libere pentru toți ceilalți (precomenzi noi, alte coșuri, blocări G07). Două
  checkout-uri simultane nu pot depăși capacitatea.
- „Confirmă împărțirea” transformă fiecare hold în rezervare (`reserve(..., { fromHold })`) și creează părțile, fiecare
  cu contractul, avansul și livrarea ei. „Renunță” eliberează imediat locurile.
- Un hold expirat dispare la reconciliere: eliberează doar locurile ținute, niciodată o comandă confirmată. Dacă clientul
  confirmă după expirare, planul se recalculează pe locurile libere de atunci, iar ce nu încape așteaptă.
- Coșul nu e contract: nu creează părți, nu cere avans și nu îngheață contractul până la confirmare.

## Rămâne
- Alegerea explicită a gospodăriilor de către client: azi propunerea e calculată automat, după regula „clientul nu alege
  lotul”.
- Politica versionată pentru modificările automate pe etape și excepția Admin (GC08-04, partea de policy).
- Schimbarea adresei înainte de stabilirea traseului, cu reverificare GEO-80 (P6b), produce o versiune nouă.
- Blocare pe rând (SELECT … FOR UPDATE) la adăugarea concurentă de versiuni. Azi rulează într-o tranzacție, fără lock.
