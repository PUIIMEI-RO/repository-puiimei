# ADR-019 — C01: comenzile se leagă de contul clientului doar după verificare

Data: 09.12.2026 · Stare: acceptat (P6a din CP-GC01-20261208) · Teste: `client-leaga-comanda`

## Context
CP-GC01 §10 (C01): profilul se asociază ulterior numai după verificarea identității, nu după nume / telefon / e-mail
neconfirmat. As-built (#145): la crearea unui cont de client din Admin, toate comenzile cu același e-mail se legau
automat de cont — e-mailul nu era confirmat (linkul de activare îl copiază adminul), deci oricine cu un cont creat pe
e-mailul altcuiva i-ar fi văzut comenzile (contradicția 3 din reconcilierea P0).

## Decizie
- Crearea contului nu mai leagă nimic.
- Clientul autentificat leagă singur o comandă din pagina ei, doar dacă: a deschis-o acum cu PIN-ul trimis pe contactul
  comenzii (sau dat de administrator după verificare), e-mailul comenzii = e-mailul contului, iar comanda nu e a altui
  cont. Legarea e atomică pe comandă (`claimForCustomer`, tranzacție): două conturi simultane → câștigă primul; se leagă
  toată familia (părțile unei comenzi împărțite). Acțiunea e auditată.

## Rămân (P6b+)
OTP pentru profilul complet fără parolă permanentă, adrese multiple cu versiuni și schimbarea adresei cu reverificare
GEO-80 înainte de traseu (GC-17), istoric / statistică, PJ (suport tehnic, comercial oprit).
