# P8 — Matricea de acceptanță CP-GC08 (10.12.2026, Claude)

Stare reală pe `main` la 809af17 (după #182), plus PR-ul P8. Cum se citește un rând:
- „Implementat + testat” înseamnă cod în `main` și un test automat care trece în CI. Nu înseamnă lansat cu date reale.
- „Parțial” înseamnă că lipsește o parte a criteriului; lipsa e scrisă în rând.
- „Blocat” înseamnă că lipsește o decizie sau o validare din afara codului.

| ID | Criteriu (prescurtat) | Stare | Cod / ADR | Teste | PR |
|---|---|---|---|---|---|
| GC08-01 | G05: 14 poziții adiacente, 14→1, fără GPS zilnic | Implementat + testat | `lib/gis/pen-circuit.ts`, ADR traseu | `pen-circuit.test.ts`, `traseu-tarc.spec.ts`, `plan-dxf.spec.ts` | #165, #179 |
| GC08-02 | Coș pe 2 gospodării → 2 contracte / plăți, același client | Implementat + testat | `lib/cart.ts`, `lib/contract-snapshot.ts` | `cos-checkout.spec.ts`, **`circuit-gc08.spec.ts`** | #175, #177, P8 |
| GC08-03 | Checkout concurent fără depășire; hold expirat | Implementat + testat | `server/seats*.ts` | `seats-core.test.ts`, `cos-checkout.spec.ts` | #177 |
| GC08-04 | Modificări doar în etapă / politică, snapshot intact | Implementat + testat | `lib/contract-snapshot.ts` | `contract-snapshot.test.ts`, `contract-versiuni.spec.ts` | #175 |
| GC08-05 | C03: proiecție autorizată, mortalitate + efect propriu, furaj fără cost | Implementat + testat | `lib/production-view.ts`, ADR-023 | `production-view.test.ts`, `productie-client.spec.ts`, `circuit-gc08.spec.ts` | #178 |
| GC08-06 | Decont 10 pui / 450 / 480 / 120 / 1050 | Implementat + testat (cu modelul de avans al fondatorului din 09.12) | `lib/delivery-settlement.ts`, ADR-020 | `delivery-settlement.test.ts`, `decont-livrare.spec.ts`, `circuit-gc08.spec.ts` | #172, #176 |
| GC08-07 | Retry, concurență, rotunjire, avans excedentar, părți decalate (fără rambursare: decizia fondatorului) | Parțial | `delivery-settlement.ts`, `mortality-reserve.ts` | Teste de rotunjire și de părți; avansul peste total e anomalie, nu restituire. | #172 |
| GC08-08 | Plată inițiată / confirmată / reconciliată, webhook | **Blocat** | — | — | — |
| GC08-09 | QR scoped / anti-replay, foto, GPS și temperatură la fiecare stop | Implementat + testat | `lib/stop-evidence.ts`, `server/delivery.ts` | `stop-evidence.test.ts`, `livrare-dovezi.spec.ts`, `triple-qr.spec.ts` | #149, #173 |
| GC08-10 | Poziția curierului doar la cerere, prospețime | Implementat + testat | `lib/gps-log.ts` | `gps-log.test.ts`, `gps-curier.spec.ts` | #169 |
| GC08-11 | Lipsă / refuz / deteriorare / temperatură → incident, fără închidere falsă | Implementat + testat | `server/delivery.ts` | `livrare-dovezi.spec.ts` (4 scenarii) | #174 |
| GC08-12 | AI doar cu transfer la om, fără bani / note / alte gospodării | **Neimplementat** | — | — | — |
| GC08-13 | P1 → toate comenzile afectate; contestare / redeschidere | Parțial | `lib/support.ts`, ADR-025 | `support.test.ts`, `sesizari.spec.ts` | #180 |
| GC08-14 | O evaluare per comandă și per caz | Implementat + testat (proiecția G08: parțial) | `lib/support.ts`, evaluare comandă | `sesizari.spec.ts` (evaluarea cazului), `triple-qr` / confirmare | #180 |
| GC08-15 | Rezumat săptămânal + important imediat, SMS doar importante, dedup, citit ≠ livrat | Implementat + testat | `lib/notify.ts`, `lib/weekly-summary.ts`, ADR-026 | `notify.test.ts`, `weekly-summary.test.ts`, `c07-notificari.spec.ts` | #181 |
| GC08-16 | Opt-in preanunț / deschidere, revocare blochează, fără rezervare | Implementat + testat | `lib/notify.ts` | `notify.test.ts`, `c07-notificari.spec.ts` | #181 |
| GC08-17 | Sesiune nouă = autentificare, revocare, OTP, fără „ține-mă minte” | Implementat + testat (client) | `lib/account-security.ts`, `server/auth-sessions.ts`, ADR-027 | `account-security.test.ts`, `c08-securitate.spec.ts` | #182 |
| GC08-18 | Contacte / adrese versionate, export, rectificare, dezactivare fără ștergere | Implementat + testat (retenția juridică: de validat) | `server/account.ts`, `lib/address-book.ts` | `address-book.test.ts`, `c08-securitate.spec.ts`, `c08-adrese-email.spec.ts` | #182, C08 pas 2 |
| GC08-19 | Master doar structură, Admin operațional; teste negative câmp / tenant / acțiune / fișier | Implementat + testat (pe suprafețele verificate) | ADR-012, VAMA | `master-admin.spec.ts`, `idor.spec.ts`, `files.spec.ts`, **`gc08-19-negativ.spec.ts`** | #161, P8 |
| GC08-20 | Circuit sintetic G → C cu 2 gospodării, mortalitate, livrare parțială, reclamație, notificări, regularizare, audit | Implementat + testat (cu limitele de mai jos) | — | **`circuit-gc08.spec.ts`** (5 pași) | P8 |

## Ce lipsește, pe criterii

- **GC08-07.** Nu există încă:
  - un test dedicat de retry / concurență pe plată;
  - avansul excedentar;
  - **„refund aprobat” nu se aplică.** Decizia fondatorului (09.12, confirmată 10.12.2026): nu există rambursare;
    avansul nu depășește suma finală, iar diferențele se scad din restul de plată. Un avans peste total e o anomalie de
    date de verificat în Admin.
- **GC08-08.** Nu există integrare de plăți. Mandatul interzice plăți reale, iar furnizorul și regimul fiscal nu sunt
  validați. Azi confirmarea e manuală, prin reconciliere de Admin (`feedPayment`).
- **GC08-12.** Nu există asistent AI în C06; rutarea e automată, pe reguli, iar cazurile ajung la oameni. Criteriul e
  îndeplinit trivial (niciun AI nu acționează), dar componenta AI lipsește.
- **GC08-13.** Ce există: P1 blochează coletele nepredate ale lotului și listează comenzile afectate; tranzițiile de
  contestare și redeschidere sunt în model. Ce lipsește: testul E2E de redeschidere și deduplicarea
  compensării (fără refund, conform deciziei fondatorului).
- **GC08-18.** Completat pe 10.12: adresele versionate, cu reevaluare GEO-80, și schimbarea e-mailului prin cod.
  Rămâne retenția juridică (validare).
- **GC08-20.** Plata confirmată, coletul predat și pierderea din jurnal se scriu direct în bază: la fel ca în testele
  de card, aceste ecrane au testele lor separate. Regularizarea finală a lotului se verifică în `decont-livrare.spec.ts`,
  nu în circuit.

## Comenzi rulate (local, 10.12.2026)

| Comandă | Rezultat |
|---|---|
| `npm test` | 313 / 313 trec |
| `npx tsc --noEmit`, `npx eslint src e2e` | fără erori |
| `npm run build` | reușit (fonturile Google înlocuite temporar, doar local; CI le folosește pe cele reale) |
| `npx playwright test e2e/circuit-gc08.spec.ts` | 5 / 5 trec |
| `npx playwright test e2e/gc08-19-negativ.spec.ts` | 2 / 2 trec |
| `npx playwright test` pe testele de client, C07 și C08 | trec |

Local pică două teste, independent de P8:
- `audit` AUD-T02 (cheltuieli), din cauza bazei locale refolosite. A trecut în CI pe #181 și #182.
- `navigation` NAV-T12, din cauza timeout-ului hărților: țiglele de hartă sunt blocate de proxy-ul local.

## Compatibilitate / rollback
- **P8 adaugă doar teste și documentație;** nu are migrări.
- **C08 (#182):** tokenurile vechi de sesiune nu mai sunt valide, deci toți utilizatorii se autentifică o dată, din
  nou. Rollback: revenirea commit-ului. Tabelele turnului v7 sunt aditive și pot rămâne.
