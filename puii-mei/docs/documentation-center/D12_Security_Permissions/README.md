# PUII MEI — D12 Security Permissions

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Politici de acces
Identități individuale, principiul accesului minim, rol și domeniu, autorizare server-side și audit. MASTER nu ocolește mandate sau separarea mediilor. Conturi DEMO distincte, credențiale unice furnizate securizat, fără parole în repo. Revocare la schimbarea rolului, revizuire periodică, protejarea sesiunilor și documentelor. Teste defensive de acces autorizat/refuzat, fără exploatare.

## MASTER — consola fondatorului, deasupra M01–M16 (decizie confirmată)
Master este suprafața de control transversală, nu un duplicat al modulului Administrator M02. Bara laterală principală enumeră toate cele 16 module M01–M16, în ordine, cu M02 Administrator ca Central Command operațional. Selectarea unui modul schimbă suprafața de lucru și afișează navigarea secundară cu paginile aprobate ale modulului; Master poate consulta fiecare dintre cele 150 de pagini din aceeași sesiune, fără ieșire spre website sau schimbarea identității. M01 deschide administrarea/previzualizarea website-ului, nu o sesiune client anonimă. Home implicit propus: A01 Operational Map. Master are acces transversal la toate domeniile prin autorizare explicită VAMA, inclusiv configurarea conexiunilor, însă nu vede secrete brute și nu ocolește validările, mandatele, aprobările obligatorii, auditul sau separarea mediilor. Previzualizarea rolurilor este marcată distinct, fără impersonare implicită sau executare în numele altui utilizator. Navigare: meniu Master → modul → pagină; revenire la Master și breadcrumbs permanente. Fiecare modul păstrează designul propriu. Master este un shell de navigare și control, nu o pagină în plus pentru fiecare modul; totalul rămâne 150 pagini funcționale.

## MASTER — Audit General (decizie fondator 30.11.2026)
Suprafață transversală permanentă în bara MASTER, distinctă de cele 150 de pagini funcționale M01–M16. Un jurnal central de evenimente auditabile ICA, cu perspective specializate, nu copii ale aceluiași eveniment.
### Design și funcții
- Home audit: indicatori evenimente, aprobări, excepții, incidente, filtre perioadă, actor, rol, modul, entitate, categorie, acțiune, rezultat, severitate și ID corelație.
- Registru cronologic, panou detalii, comparație înainte/după unde este permis, legături către înregistrarea sursă și dovezi autorizate, cronologie corelată a ciclului/comenzii/lotului/decontării.
- Categorii: operațional, financiar/fiscal, veterinar, juridic, personal/utilizatori, agenți AI, VAMA, ICA și sistem. Export redactat conform permisiunii; accesul la audit și exportul sunt la rândul lor auditate.
- Eveniment: ID stabil, UTC și afișare locală, actor uman/agent/serviciu, rol efectiv, modul/pagină, entitate și domeniu, acțiune, rezultat, referință sursă, versiuni înainte/după dacă adecvate, justificare/aprobare, ID corelație și dovezi. Evenimentele sunt append-only prin flux autorizat; corecțiile sunt evenimente distincte, fără rescrierea istoricului.
- Nu înregistra secrete, parole, tokenuri, date bancare complete ori date personale excesive. Retenție și acces conform politicii validate; jurnal și dovezi separate, protejate, verificabile. MASTER nu ocolește restricțiile legale, mandatele sau autorizarea server-side.
### Perspective existente și conectare
A14/M11: controale gospodării, inspecții, rezultate veterinare, măsuri și reverificări; A20: audit tehnic și sistem; A07/M10: tranzacții, decontări, taxe și transferuri; M16: contracte/mandate; M12/A18: sarcini, propuneri, aprobări, execuție AI; A19/VAMA: acordări/revocări și versiuni; Interface Builder: modificări, validări, publicări și reveniri; celelalte module: evenimente relevante propriului domeniu. Public M01 nu expune jurnalul, doar agregări aprobate. V17 Sistem este catalogul de prize pentru audit, cu proiecții autorizate distincte după domeniu. Niciun drept de citire nu conferă drept de modificare a jurnalului.
### Acceptanță
Teste sintetice: corelarea evenimentelor de la onboarding până la livrare/decont; atribuire actor și rol; acces propriu vs altă gospodărie; evenimente corelate fără dublare; înainte/după redactat; export autorizat/refuzat; auditul accesului; integritate și retenție; fără date sensibile în jurnale. Claude verifică mecanismul as-built și reutilizează jurnalul existent dacă adecvat; nu introduce o a doua sursă de adevăr. Fără migrare/deploy neaprobată.



## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Protecția temporară a site-ului (30.11.2026)
Server-side, în `src/proxy.ts` + `src/server/site-mode.ts`: cu `MAINTENANCE_MODE=1`, tot site-ul public (inclusiv
`/precomanda` și `/devino-partener`) arată doar pagina cu parolă (`/in-constructie`). Parola = `PREVIEW_KEY`, pusă doar în
Vercel › Environment Variables (niciodată în GitHub sau chat). La parola corectă (POST `/acces`) se setează un cookie
httpOnly cu **amprenta** parolei (nu parola), valabil 30 de zile pe `puiimei.ro` și `www.puiimei.ro`. Schimbarea parolei
invalidează toate accesele. Acțiunile publice verifică și ele accesul pe server (`src/server/site-guard.ts`), ca protecția
să nu fie ocolită prin apeluri directe. `/admin`, conturile, livrarea și confirmările rămân accesibile cu autentificare /
link. Banda „Under construction” e oprită implicit (repornire doar cu `UNDER_CONSTRUCTION=1`). Teste: `site-mode.test.ts`.

## Hărți și geocodare (30.11.2026)
Plăcile hărții vin din `tile.openstreetmap.org` și `server.arcgisonline.com` (deja în CSP `img-src`). Căutarea
localităților se face doar pe server (Nominatim, identificare PuiiMei, 4 s, o dată per localitate), cu numele satului și
județul — fără date personale. Pe hartă apar doar nume publice de gospodării și localități.

## VAMA client — telecomanda (01.12.2026)
- Fiecare pagină din `/cont/client` validează pe server: utilizatorul, comanda selectată (doar a lui; cookie-ul ține
  minte doar numărul, verificat la fiecare cerere), resursa (țarc al comenzii, gospodăria comenzii, actul comenzii) și
  acțiunea. Regula pură: `src/lib/client-remote.ts › clientMayOpen`; aplicarea: `src/server/client-remote.ts ›
  requireClientResource` (404 + eveniment de audit `client.vama.refuz`).
- Documente: `documentVisibleTo` — clientul deschide doar `factura` cu `invoiceKind = avans` și `contract`, cu
  `preorderId` al unei comenzi proprii; descărcarea trece prin `/fisiere/<id>` (`canViewDocument`).
- Fotografiile jurnalului: ca înainte, cu codul comenzii pe lot (`/foto/<id>?o=…`).

## Actualizare CP-GC01 — 08.12.2026
VAMA server-side, Master control plane, Admin data plane, obiect/câmp/acțiune/tenant; OTP profil vs cheie comandă; coordonate private și GPS curier doar în transport activ; audit și refuz implicit.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## MASTER ≠ Admin (as-built, 08.12.2026, P0 SEC, ADR-012, GC-01)
- Dreptul MASTER e **explicit**: adminul din mediu (`ADMIN_USER`) sau conturile admin din `MASTER_USERS` (Vercel,
  e-mail sau nume de utilizator, separate prin virgulă). Rolul `admin` singur nu mai deschide MASTER.
- Server: `isMaster` / `requireMasterUser` (`src/server/session.ts`), `requireMaster` (`src/server/auth.ts`), regula pură
  `src/lib/master-access.ts`. Fiecare pagină `/master/**` are garda proprie (test static `src/lib/master-guards.test.ts`).
- Doar MASTER: consola și acțiunile DEMO, „Șterge datele de test”, conturile DEMO, crearea de administratori și
  link nou / dezactivare / reset MFA / ștergere pe conturi de administrator (blochează preluarea contului fondatorului).
- Teste: unit GC-01 (`src/lib/master-access.test.ts`), E2E `e2e/master-admin.spec.ts`.

## Actualizare CP-GC08 — 09.12.2026
C08 autentificare la fiecare sesiune, nu la fiecare pagină; fără remember-me bypass; revocare server, OTP profil vs cheie singură comandă; VAMA per obiect/câmp/acțiune/fișier.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## C08 — sesiuni și date personale (as-built, 10.12.2026, ADR-027)
- Sesiune pe server pentru toate rolurile, verificată la fiecare cerere și revocabilă individual. Ieșirea din cont o
  închide și pe server; schimbarea parolei / dezactivarea le închid pe toate.
- Client: parolă + cod pe e-mail la fiecare sesiune de browser, fără „ține-mă minte”. Durata 12 h, inactivitate 2 h
  (propus). Codul se păstrează doar ca amprentă.
- Celelalte roluri: 14 zile, ca înainte (de decis dacă primesc regula C08).
- Acțiunile sensibile (rectificare, export, dezactivare) cer parola. Dezactivarea nu șterge nimic; obligațiile active o
  țin în așteptare.

## CP-ADMIN-DESKTOP-20261212 — surse, mandat și verificare
AD01–AD18, REC 36/36, ICA și Admin Desktop aprobate funcțional. ML01–ML12: 481; MZ01–MZ12: 915. Aprobările nu echivalează cu implementare. Inventarele literale pe sub-ID nu sunt integral recuperate; nu le reconstrui/renumerota, păstrează ML10 excluderile originale. Aplică prospectiv deciziile CP-PROD-APR și ECO-MORT: ciclu 60 zile, aprovizionare integrală per țarc, depozite temporare numai furaje, rezervă mortalitate 11% versionată doar în avans. Admin operațional integral; Master exclusiv configurație structurală; VAMA server-side. [Checkpoint verificat](../../architecture/CP-VERIFICARE-20261212.md) · [ML/MZ original](../../architecture/CHECKPOINT-ML-MZ-2026-12-10.md) · [Mandat Admin Desktop original](../../architecture/CP-ADMIN-DESKTOP-20261212.md). Următoarea etapă: Admin Mobile. Fără merge/deploy din mandatul documentar.

## VAMA Admin: capabilități pe funcție (as-built, 13.12.2026, R1 din reconcilierea AD01–AD18)
- **Ce s-a schimbat:** fiecare pagină și fiecare server action din Admin cer o **capabilitate**, nu doar rolul `admin`.
  - Catalogul are 30 de capabilități, grupate pe AD01–AD18: citire, scriere și aprobare.
  - Catalogul și profilurile sunt în `src/lib/ica/admin-caps.ts`.
- **Cum se decide:** Librarian decide prin `decideAdminCap`, cu refuz implicit.
  - Pagini: `requireAdminPage(cap)` (`server/session.ts`).
  - Acțiuni: `requireAdminCap(cap)` (`server/auth.ts`).
  - Cele trei acțiuni de admin din spațiul gospodarului (prelungiri, decizia pe lot, verificarea documentului) au trecut și ele pe capabilități.
- **Profiluri:**
  - `complet`: toate capabilitățile;
  - `operational`: fără financiar, investiții și utilizatori;
  - `financiar`;
  - `citire`: fără nicio scriere.
- **Atribuirea:** profilul se atribuie **doar din MASTER › VAMA › Profiluri Admin** (`requireMaster`, cu audit `master.vama.setAdminProfile`). Adminul nu își poate schimba singur drepturile.
- **Compatibilitate:**
  - contul de admin fără profil primește `complet`;
  - un profil necunoscut primește **nicio** capabilitate;
  - MASTER are întotdeauna toate capabilitățile.
- **Ce vede utilizatorul:**
  - meniul Admin și coada „Astăzi” ascund ce nu e în profil;
  - secțiunea IBAN de pe pagina de comenzi apare doar cu `admin.financiar.iban`;
  - accesul direct la o pagină fără capabilitate duce la `/admin/acces-refuzat`.
- **Teste:**
  - `src/lib/ica/admin-caps.test.ts` verifică toate cele 57 de acțiuni și toate paginile Admin: fiecare are gardă, fiecare capabilitate e folosită, iar meniul cere aceeași capabilitate ca pagina;
  - E2E `vama-admin.spec.ts`: MASTER atribuie profilul, adminul operațional e refuzat pe server, iar adminul nu-și poate schimba singur profilul.
- **Încă deschis:**
  - ~~`requireRole` lasă în continuare adminul să treacă prin gărzile altor roluri~~ — rezolvat pe 13.12.2026 (vezi mai jos).
  - Capabilitățile per ID AD (granularitate mai fină) vin odată cu implementarea fiecărui modul.

## Sarcini și aprobări (13.12.2026, pasul 3)
- Două capabilități noi (AD11), deci catalogul are acum 32:
  - `admin.sarcini.citire`: panoul sarcinilor și coada de aprobări;
  - `admin.sarcini.scriere`: creare, atribuire, verificare, anulare.
- Profilurile:
  - `operational` le are pe amândouă;
  - `financiar` și `citire` au doar citirea.
- Coada `/admin/aprobari` arată fiecărui profil doar elementele pe care are dreptul să le decidă (capabilitatea de
  scriere a fluxului).
- Responsabilul (gospodar, manager) acționează doar pe sarcinile atribuite lui. Serverul verifică atribuirea.
- Doar supervizorul (adminul) poate face aceste acțiuni: acceptă, respinge, anulează, redeschide.
- Respingerea, blocarea și anularea cer motiv.

## Incidente și restricții (13.12.2026, pasul 4)
- Două capabilități noi (AD10), deci catalogul are acum 34:
  - `admin.sanitar.citire`: restricțiile active și istoricul lor (`/admin/incidente/restrictii`);
  - `admin.sanitar.scriere`: impunerea și ridicarea restricțiilor (ridicarea cere actul veterinar).
- Registrul central de incidente folosește capabilitățile existente `admin.incidente.citire/scriere`.
- Profilurile: `operational` le are pe amândouă; `financiar` și `citire` au doar citirea.
- Gărzile restricțiilor sunt pe server, nu în interfață: crearea turei și ridicarea coletului (livrare), pornirea
  țarcului (populare), rezervarea locurilor și coșul (precomenzi).
- Gospodarul raportează doar pentru gospodăria lui; lotul trebuie să fie al gospodăriei (verificat pe server).

## Aprovizionare (13.12.2026, pasul 5)
- Fără capabilități noi: `admin.aprovizionare.citire/scriere` acoperă acum și furnizorii și comenzile (catalogul rămâne 34).
- Aprobarea comenzii e doar a gospodăriei (verificat pe server: rolul și gospodăria comenzii). Compania nu o poate aproba.
- Gospodarul acționează doar pe comenzile gospodăriei lui.

## Harta operațională (13.12.2026, pasul 6)
- Fără capabilități noi: `/admin/harta` cere `admin.comanda.citire` (catalogul rămâne 34).
- Pe hartă apar doar numele publice ale gospodăriilor și localitatea; fără adresele sau pozițiile clienților.

## Analize și pregătire (13.12.2026, pasul 7)
- Două capabilități noi, deci catalogul are acum 36:
  - `admin.analize.citire` (AD15): `/admin/analize` și raportul CSV `/admin/analize/raport`;
  - `admin.pregatire.citire` (AD18): `/admin/pregatire`.
- Profilurile `operational`, `financiar` și `citire` le au pe amândouă (sunt de citire).
- Valorile în lei din analize (pagină și CSV) apar doar cu `admin.financiar.citire`.
- Raportul CSV nu conține date ale clienților; textele care încep cu `=`, `+`, `-` sau `@` sunt neutralizate (fără formule în Excel).

## Adminul în acțiunile altor roluri (as-built, 13.12.2026)
- `requireRole(roles, { admin })` nu mai lasă adminul să treacă implicit. Adminul intră într-o acțiune a gospodarului
  doar dacă acțiunea declară capabilitatea cerută și profilul lui o are (MASTER are tot). Implicit: refuz.
- Lista aprobată (verificată de `admin-caps.test.ts`; orice trecere nouă cere modificarea testului):

  | Acțiunile gospodarului | Capabilitatea cerută adminului |
  |---|---|
  | Loturi: lot nou, modificare, pornirea țarcului | `admin.loturi.scriere` |
  | Terenul declarat (din vederea gospodăriei) | `admin.gospodarii.scriere` |
  | Încărcarea documentelor | `admin.documente.scriere` |
  | Cheltuielile (adăugare, modificare, anulare) | `admin.financiar.scriere` |
  | Etichete, ture, PIN și acces curier | `admin.livrari.scriere` |
  | Recepția și mișcările de furaj pe țarc | `admin.aprovizionare.scriere` |
  | Securitatea propriului cont (cod de confirmare) | `admin.panou` |

- Adminul **nu** mai poate face în locul gospodarului:
  - confirmarea îngrijirii zilnice și jurnalul de creștere (sunt declarațiile gospodarului; în vederea gospodăriei sunt doar previzualizare);
  - declararea spațiului de furaje;
  - decizia de cumpărare din comenzile de aprovizionare: aprobarea, recepția și plata, pentru că gospodăria e cumpărătorul (regula „ECORATE nu e intermediar”);
  - predarea coletului (QR) și raportarea problemelor la echipamente.
- Acțiunile managerului local / zonal nu mai acceptă adminul. Ce măsoară managerul, adminul doar confirmă (separarea sarcinilor).
- Interfața urmează aceeași regulă:
  - în vederea gospodăriei, jurnalul e doar pentru citire, iar îngrijirea zilnică arată doar starea;
  - pagina coletului îi spune adminului că predarea o confirmă gospodarul;
  - paginile de furaje, echipamente și incidente ale gospodarului cer contul legat de gospodărie.
- Managerul local raportează incidente doar în gospodăriile din comunele lui (verificat pe server). Analiza, măsurile, restricțiile și închiderea rămân la Admin (`admin.incidente.scriere`, `admin.sanitar.scriere`).

## Schimbarea e-mailului clientului (13.12.2026)
- Decizia fondatorului: cod pe adresa veche, apoi link de activare pe adresa nouă.
- Pasul 1 cere parola (`reverify`, limită de încercări). Codul de pe adresa veche e o provocare OTP obișnuită.
- Linkul are forma `/cont/email-nou?t=<userId>.<secret>`. Pe server se păstrează doar amprenta HMAC (`keyedHash("email-link")`),
  cu expirare la 24 h. La activare amprenta se șterge, deci linkul nu se poate refolosi.
- Activarea se face cu un buton (POST), nu la deschiderea linkului, ca previzualizarea automată din căsuța de e-mail să nu o declanșeze.
- La activare: istoric de contact, toate sesiunile închise (rămâne doar cea din care s-a deschis linkul, dacă e a contului), alertă pe adresa veche.
