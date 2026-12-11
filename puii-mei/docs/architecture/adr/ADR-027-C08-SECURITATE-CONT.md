# ADR-027 – C08: setări și securitate (pasul 1)

Data: 10.12.2026 · Stare: propus (PR) · Cod: `src/lib/account-security.ts`, `src/server/auth-sessions.ts`, `src/server/account.ts`
Turnul ICA v7: `control.auth_sessions`, `control.auth_challenges`, `control.account_requests` (aditive).

## Decizie
- **Sesiuni pe server.** Fiecare autentificare creează o înregistrare: dispozitiv grosier („Chrome · Android”),
  metodă, creare, ultima activitate, expirare. Cookie-ul `puii_sesiune` poartă, semnat, doar id-ul ei. La fiecare cerere
  se verifică:
  - semnătura;
  - contul activ;
  - `sessionVersion`;
  - înregistrarea: să nu fie revocată, expirată sau inactivă peste prag.

  Tokenurile vechi, fără id de sesiune, nu mai sunt valide: după deploy, toți se autentifică o dată, din nou.
- **Client (GC08-17):**
  - autentificare la fiecare sesiune: cookie de sesiune al browserului, fără „ține-mă minte”;
  - parolă + **cod unic pe e-mail (OTP)** la fiecare intrare: 6 cifre, valabil 10 minute, o singură folosire, maximum
    5 încercări pe cod și 10 pe cont la 15 minute;
  - se păstrează doar amprenta HMAC a codului; codul nu apare în subiect, în loguri sau în evidența outbox;
  - durata maximă 12 h, inactivitate 2 h (**valori propuse**, `SESSION_POLICY`);
  - cheia comenzii (PIN) rămâne acces limitat la o singură comandă (C01).
- **Celelalte roluri** păstrează durata de până acum (14 zile, cookie persistent), dar sesiunea e acum pe server și
  revocabilă. Regula strictă C08 nu le-a fost extinsă fără decizia fondatorului.
- **Sesiuni active:** titularul le vede și le închide individual sau pe toate celelalte. Ieșirea din cont închide
  sesiunea și pe server, deci un cookie copiat nu mai merge. Fiecare conectare nouă lasă o alertă de securitate în
  aplicație.
- **Drepturi asupra datelor (GC08-18)**, toate cu reverificarea parolei:
  - rectificarea numelui și telefonului, cu istoric (`contactHistory`);
  - exportul JSON al datelor proprii, fără secrete (parolă, chei MFA, tokenuri, amprente);
  - cererea de dezactivare. Obligațiile active (comenzi în curs, sesizări deschise) o țin „în așteptare”. Adminul o
    procesează din „Cereri de cont”, iar obligațiile se reverifică atunci. Contul se **dezactivează, nu se șterge**;
    sesiunile se închid, iar comenzile, contractele și actele rămân.
- **E2E:** testele află codul din amprentă, cu `SESSION_SECRET` al serverului de test. Aplicația nu are nicio ocolire.

## De decis / de făcut
- Valorile sesiunii clientului (12 h / 2 h) și dacă regula „autentificare la fiecare sesiune” se aplică și
  gospodarilor, managerilor, investitorilor, Adminului.
- E-mailul platformei (`RESEND_API_KEY`, `EMAIL_FROM`) trebuie configurat înainte ca clienții să se autentifice: fără
  el, codul nu ajunge și profilul complet nu se deschide (fail closed).
- Gospodării favorite, sezon și cantitate preferate; temă deschisă / închisă.
- Retenția și ștergerea după procedura juridică validată (acum nu se șterge nimic automat).

## Pasul 2 (10.12.2026) — adrese și e-mail
- **Agenda de adrese** (`src/lib/address-book.ts`), cel mult 10 adrese active:
  - o modificare adaugă o versiune; versiunile vechi rămân neschimbate;
  - arhivarea nu șterge;
  - comenzile își păstrează adresa din contract (snapshot). Mutarea unei comenzi pe adresa nouă e o modificare de
    contract (C02), nu se face automat;
  - fiecare versiune se reevaluează GEO-80 (80 km geodezic) față de gospodăria fiecărei comenzi active: în limită,
    peste limită sau nedeterminat (fără pin).
- **Schimbarea e-mailului:**
  - parola + codul trimis pe adresa **nouă**; până la confirmare contul folosește adresa veche;
  - adresa altui cont e refuzată;
  - la confirmare: istoric `contactHistory` (field `email`), celelalte sesiuni se închid, iar adresa veche primește o
    alertă.
- **Notificările** pentru comenzile legate de un cont merg la datele de contact verificate ale contului (e-mail
  confirmat, telefon rectificat). Comanda își păstrează datele din contract.
