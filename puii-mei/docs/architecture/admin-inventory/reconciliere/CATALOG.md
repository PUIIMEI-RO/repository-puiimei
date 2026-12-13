# Catalogul componentelor folosit la reconcilierea AD02–AD18

Fiecare cod e o componentă existentă pe `main`, verificată manual la 13.12.2026. Componentele „context” (gospodării, loturi, comenzi, manageri, panouri, economie simulată, platformă) nu sunt suficiente singure: un ID atins doar de ele rămâne `MISSING-AUTO`.

| Cod | Tip | Ce există în cod (dovezi) |
|---|---|---|
| GOSP | context | Admin › Gospodării (`/admin/gospodarii`, editare, regim, documente, jurnal, plan măsurat); `server/repositories/catalog.ts`; e2e `admin-command-center` |
| ENROL | funcțională | `/admin/cereri-cont`, `/admin/parteneri`, „Devino partener” (`server/repositories/applications.ts`) |
| MGR | context | Rolurile `manager-local` / `manager-zonal` (`/admin/utilizatori`), teritoriu pe comune (`server/territory.ts`), panoul `/cont/manager` |
| LOT | context | `/admin/loturi` (aprobare, decont), `lib/lots.ts`, `lib/lot-day.ts`; e2e `ciclu-60`, `overbooking` |
| TARC | funcțională | Țarcuri și rotația pe 14 poziții (`lib/rotation.ts`, `lib/order-pens.ts`), plan de teren măsurat (`repositories/land.ts`) |
| CAP | funcțională | Locuri pe lot și supra-ocupare (`server/seats.ts`, `lib/capacity.ts`); e2e `overbooking` |
| ORD | context | Precomenzi și comenzi (`/admin`, `/admin/comenzi/[n]`, `server/orders.ts`), panoul clientului; e2e `paginare`, `smoke`, `circuit-gc08` |
| CART | funcțională | Coș cu locuri ținute temporar (`lib/cart.ts`) |
| CONTR | funcțională | Contractul versionat al comenzii (`ContractDocument`, `lib/contract-snapshot.ts`); e2e `contract-versiuni` |
| PAY | funcțională | Avans, sold per livrare, decont lot (`avans-actions.ts`, `lib/delivery-settlement.ts`, `server/settlement.ts`); e2e `decont`, `decont-livrare`, `compensare` |
| IBAN | funcțională | Schimbare IBAN cu confirmare telefonică + MFA (`server/iban.ts`); e2e `iban`, `mfa` |
| PRICE | funcțională | `/admin/preturi`, `lib/pricing.ts`; MASTER A07 (lei/kg, demo) |
| ECON | context | Decont lot în lei/kg; MASTER economie E01–E10 și A07 (simulare/demo, `lib/economy-v2.ts`) |
| INV | funcțională | `/admin/investitii`, panoul investitorului, `server/funding-state.ts` |
| DELIV | funcțională | Livrări live, ture, etichete colete (`/admin/livrari`, `server/delivery.ts`, `/curier`); e2e `courier`, `livrare-dovezi` |
| QR | funcțională | Cele 3 coduri QR + PIN pe tură (`lib/delivery-qr`, `server/courier-session.ts`); e2e `courier` |
| COLD | funcțională | GPS și temperatură la fiecare oprire (`lib/gps-log.ts`, `lib/stop-evidence.ts`); e2e `gps-curier` |
| FEED | funcțională | `/admin/furaje` (necesar pe lot, spații de depozitare), `lib/feed-supply.ts`; MASTER furaje; e2e `furaje` |
| DEPOT | funcțională | Spațiile de depozitare a furajelor (`/admin/furaje`, `server/feed-supply.ts`) |
| PUI | funcțională | Puii de o zi în avans și decont (`lib/pricing.ts`, decont lot) |
| LOG | funcțională | Jurnalul de creștere cu poze (`repositories/growth-log.ts`, `lib/growth-log.ts`), `/admin/monitorizare`, îngrijire zilnică (`lib/care-program.ts`) |
| MORT | funcțională | Mortalitate în jurnal, rezerva de mortalitate 11% (`lib/mortality-reserve.ts`) |
| WEIGH | funcțională | Măsurători și cântăriri (`server/measurements.ts`), kg reale în decont |
| EQUIP | funcțională | Echipamente și incidente de echipament la gospodar (`lib/equipment.ts`, `repositories/equipment.ts`) |
| VET | funcțională | Vizite veterinare în jurnal și în monitorizare (`/admin/monitorizare`, fișa gospodăriei) |
| SLAUGHTER | funcțională | Sacrificare în gospodărie la final de lot; kg carcasă în decont; etichete colete |
| DOC | funcțională | Documente gospodărie + expirare (`/admin/documente`, `lib/document-expiry.ts`, `repositories/documents.ts`); e2e `expiry`, `files`, `documente-publice` |
| INC | funcțională | Sesizări (`/admin/sesizari`, `server/support.ts`), incidente la predare și de echipament; e2e `sesizari` |
| NOTIF | funcțională | Notificări cu outbox (`server/notify.ts`, `server/outbox.ts`), `/admin/mesaje`, `/admin/notificari`, `/admin/comunicari`, digest; e2e `notificari`, `outbox`, `c07-notificari` |
| AUDIT | funcțională | Audit cu lanț de amprente (`server/audit-core.ts`), pașaportul comenzii, MASTER Audit; e2e `audit`, `passport` |
| USER | funcțională | `/admin/utilizatori`, autentificare + sesiuni (`server/auth.ts`, `auth-sessions.ts`), MFA (`server/mfa.ts`), limită de încercări; e2e `mfa`, `c08-securitate`, `roluri-noi` |
| VAMA | funcțională | VAMA + Librarian (`lib/ica/vama`, `lib/ica/librarian.ts`), MASTER VAMA; e2e `centrala-acces`, `ica-pas1` |
| GDPR | funcțională | Date minimizate pentru curier/client, fără coordonate la client (`lib/production-view.ts`) |
| GEO | funcțională | Zone de livrare (`/admin/zone`), GEO-80 (`lib/geo-eligibility.ts`), hărți (`FarmsMap`; MASTER A01 demo); e2e `geo80` |
| KPI | context | Admin › Astăzi (`server/admin-today.ts`), `/cifre` read-model (`server/metrics-read-model.ts`), MASTER Project Control; e2e `admin-azi`, `cifre` |
| FILTER | funcțională | Filtre locale pe paginile Admin (`searchParams`), paginare (e2e `paginare`) |
| SIM | funcțională | MASTER Simulation Center E01–E10 (`/master/simulare`); e2e `economie-simulare` |
| BACKUP | funcțională | Plan de restaurare testat local (`scripts/backup/restore-check.mjs`, D10); copia externă nu e configurată |
| TECH | context | Next.js + PostgreSQL (Neon), PWA (e2e `pwa`), diagnostic (`/admin/diagnostic`) |
| TASK | context | Sarcinile zilnice ale gospodarului (`lib/farmer-today.ts`), coada „Necesită atenția ta” din Admin › Astăzi; fără sarcini pentru manageri |
| LEGAL | funcțională | Pagina de legislație, documente fiscale încărcate de gospodar; contabilitatea e externalizată (SC-042) |

## Absențe confirmate

- Nu există asistent AI în cod.
- Site-ul și panourile sunt doar în română.
- Admin Mobile nu e proiectat (etapa următoare).
