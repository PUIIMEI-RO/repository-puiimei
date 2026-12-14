# Catalogul componentelor (14.12.2026)

Fiecare cod e o componentă existentă pe `main`, verificată manual. „Panouri” = rolurile pentru care componenta e disponibilă. Componentele „context” nu sunt suficiente singure.

| Cod | Tip | Panouri | Ce există în cod (dovezi) |
|---|---|---|---|
| GOSP | context | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Gospodăriile: Admin › Gospodării (fișă, regim, documente, jurnal, plan), fișa din panoul managerului, panoul gospodarului |
| ENROL | funcțională | Admin, Manager local, Manager zonal | `/admin/cereri-cont`, `/admin/parteneri`, „Devino partener”, cererile din comuna managerului (`/cont/manager/cereri`, recomandare către Admin) |
| MGR | context | Admin, Manager local, Manager zonal, MASTER | Rolurile `manager-local` / `manager-zonal`, teritoriu pe comune (`server/territory.ts`), panoul `/cont/manager` |
| TERR | context | Admin, Manager local, Manager zonal | Teritoriul pe comune (`server/territory.ts`, `farmsInScope`); zone de livrare (`/admin/zone`) |
| LAND | funcțională | Admin, Manager local, Manager zonal, Gospodar | Suprafața declarată / măsurată în teren / confirmată (`repositories/land.ts`), plan DXF versionat (`server/measurements.ts`); e2e `plan-dxf` |
| LOT | context | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Loturi cu aprobare, ciclu 60 de zile (`lib/lots.ts`, `lib/lot-day.ts`); e2e `ciclu-60` |
| LOTAPR | funcțională | Admin, Gospodar | Gospodarul propune lotul, Adminul aprobă / respinge cu motiv (`/admin/loturi`, `/admin/aprobari`) |
| TARC | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client | Țarcuri pe comandă, rotația pe 14 poziții doar afară după ziua 21 + vremea (`lib/rotation.ts`, `lib/order-pens.ts`); verificarea traseului de manager; e2e `traseu-tarc` |
| CAP | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Locuri pe lot, fără supra-ocupare (`server/seats.ts`, `lib/capacity.ts`); e2e `overbooking`, `cos-checkout` |
| LOG | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client | Jurnalul de creștere cu poze (`lib/growth-log.ts`), îngrijirea zilnică (`lib/care-program.ts`), `/admin/monitorizare`, vederea clientului (`lib/production-view.ts`) |
| WEATHER | funcțională | Admin, Manager local, Manager zonal, Gospodar | Notarea „rămâne la interior (vremea)” pe țarc și zi (`interior-vreme`) |
| MORT | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client | Mortalitatea în jurnal, rezerva 11% în avans, completarea după mortalitate (`lib/mortality-reserve.ts`, `server/compensation.ts`); e2e `compensare` |
| WEIGH | funcțională | Admin, Gospodar, Client | Cântărirea după sacrificare, kg reale în decont (`/admin/loturi/[cod]/decont`) |
| SLAUGHTER | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Sacrificarea în gospodărie; fereastra de sacrificare din MASTER (`server/formulas.ts`); kg carcasă în decont; calendarul, efectivul estimat și verificările premergătoare pentru manageri (`lib/slaughter-plan.ts`, `/cont/manager/sacrificare`); e2e `manager-sacrificare` |
| PUI | funcțională | Admin, Gospodar, Client | Puii de o zi: în avans, în stocul gospodăriei, scoși automat la pornirea țarcului (`lib/supplies.ts`) |
| FEED | funcțională | Admin, Manager local, Manager zonal, Gospodar, MASTER | Schema FURAJ-60 versionată în MASTER (cu fereastra), necesarul pe țarc, recepția pe fază, consum / pierderi (`lib/feed-supply.ts`); e2e `furaje` |
| DEPOT | funcțională | Admin, Manager local, Manager zonal, Gospodar | Spațiul de depozitare declarat de gospodar, verificat de manager / Admin |
| SUPPLY | funcțională | Admin, Manager local, Manager zonal, Gospodar | Furnizori, comenzi pe mandat aprobate de gospodărie, recepție (`lib/procurement.ts`, `/admin/aprovizionare`); e2e `aprovizionare` |
| STOCK | funcțională | Admin, Manager local, Manager zonal, Gospodar | Stocul de pui, așternut și materiale pe gospodărie, fără stoc negativ (`lib/supplies.ts`) |
| ORD | context | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Precomenzi și comenzi (`/admin`, `/admin/comenzi/[n]`, `/cont/manager/comenzi`, `/comanda/[token]`) |
| CART | funcțională | Admin, Client | Coș cu locuri ținute temporar, pe mai multe gospodării (`lib/cart.ts`); e2e `cos-checkout` |
| ALLOC | funcțională | Admin, Client | Alocarea automată / la alegere și lista de așteptare (`server/allocation.ts`) |
| CANCEL | funcțională | Admin, Client, Gospodar | Anularea ANULARE-01: gratuită până pornește țarcul, apoi prin preluare (`lib/cancellation.ts`); e2e `anulare` |
| ADDR | funcțională | Admin, Client | Adresa de livrare unică a comenzii, schimbabilă până la sacrificare în limita GEO-80 (`lib/delivery-address.ts`); e2e `c08-adrese-email` |
| CONTR | funcțională | Admin, Gospodar, Client, MASTER | Contractul versionat al comenzii, înghețat (`lib/contract-snapshot.ts`, `ContractDocument`); e2e `contract-versiuni` |
| TRACE | funcțională | Admin, Gospodar, Client, MASTER | Pașaportul comenzii, trasabilitatea publică pe lot (`lib/passport.ts`, `/trasabilitate/[cod]`); e2e `passport` |
| PAY | funcțională | Admin, Gospodar, Client | Avans (din schema MASTER), sold pe livrare, decont lot (`lib/delivery-settlement.ts`, `server/settlement.ts`); e2e `decont`, `decont-livrare` |
| IBAN | funcțională | Admin, Gospodar | IBAN-ul gospodăriei cu confirmare + MFA (`server/iban.ts`); e2e `iban`, `mfa` |
| PRICE | funcțională | Admin, Client, MASTER | Prețul pe kg setat direct (`/admin/preturi`, `lib/pricing.ts`); MASTER A07 |
| FEE | funcțională | Admin, Gospodar, MASTER | Facturarea onorariului ECORATE către gospodărie (`lib/fee-invoice.ts`, `/admin/onorarii`, `/master/facturare`); e2e `onorarii` |
| ECON | context | Admin, MASTER | Decont lot în lei/kg, registrul fiscal al gospodarului; MASTER economie E01–E10 (simulare) |
| EXPENSE | funcțională | Admin, Gospodar | Registrul de cheltuieli și venituri al gospodăriei (`/cont/gospodar/documente`) |
| INV | funcțională | Admin, Gospodar, Manager local, Manager zonal, MASTER | Investiții și finanțarea modernizării (`server/funding-state.ts`, `/admin/investitii`, panoul investitorului, pasul de teren al managerului) |
| DELIV | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client | Ture, colete, etichete, livrări live (`server/delivery.ts`, `/admin/livrari`, `/cont/gospodar/ture`, `/livrare/[token]`, stadiul coletelor pe lot la manager în `/cont/manager/sacrificare`); e2e `courier`, `livrare-dovezi` |
| QR | funcțională | Admin, Gospodar, Client | Cele 3 coduri QR + PIN pe tură (`server/courier-session.ts`); e2e `triple-qr` |
| COLD | funcțională | Admin, Gospodar, Client | GPS și temperatură la fiecare oprire, poziția curierului la cerere (`lib/gps-log.ts`, `lib/stop-evidence.ts`); e2e `gps-curier` |
| VET | funcțională | Admin, Manager local, Manager zonal, Gospodar | Vizitele veterinare în jurnal; restricții sanitar-veterinare care blochează rezervări / pornire / livrare (`lib/incidents.ts`, `/admin/incidente/restrictii`); e2e `incidente` |
| INC | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client | Registrul central de incidente (Admin, manager, gospodar), sesizările clienților cu SLA (`server/incidents.ts`, `server/support.ts`); e2e `incidente`, `incidente-manager`, `sesizari` |
| EQUIP | funcțională | Admin, Manager local, Manager zonal, Gospodar | Echipamente și incidentele lor (`lib/equipment.ts`, `/cont/gospodar/echipamente`, fișa managerului); e2e `echipamente` |
| TASK | funcțională | Admin, Manager local, Manager zonal, Gospodar | Sarcini și aprobări unificate, sarcini generate din reguli (documente care expiră, jurnal întârziat) pentru gospodar / manager / Admin (`lib/tasks.ts`, `lib/task-rules.ts`); e2e `sarcini`, `sarcini-reguli` |
| DOC | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Documente cu expirare și alerte, fișiere protejate, documente publice; Documentation Center (`lib/document-expiry.ts`, `/admin/documente`, `/master/docs`); e2e `expiry`, `files` |
| NOTIF | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Notificări cu outbox și inbox, rezumat săptămânal, escaladarea criticelor la 4 h (`server/notify.ts`, `server/outbox.ts`, `lib/inbox.ts`); e2e `notificari`, `c07-notificari` |
| AUDIT | funcțională | Admin, MASTER | Audit cu lanț de amprente pe fiecare acțiune (`server/audit-core.ts`), MASTER Audit; e2e `audit` |
| USER | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Conturi, sesiuni 12 h / 2 h, OTP, MFA, schimbarea e-mailului cu cod + link (`server/auth.ts`, `server/account.ts`); e2e `c08-securitate`, `mfa` |
| VAMA | funcțională | Admin, MASTER | VAMA: capabilități pe funcție pentru Admin (30), profiluri din MASTER, refuz implicit (`lib/ica/vama`); e2e `vama-admin`, `centrala-acces` |
| GDPR | funcțională | Admin, Client, MASTER | Minimizarea datelor pe rol, export și rectificare pentru client, consimțăminte (`lib/production-view.ts`, `server/account.ts`) |
| MAP | funcțională | Admin, MASTER | Harta operațională din date reale cu straturi (`/admin/harta`, `lib/admin-map.ts`), MASTER A01, fișa managerului (LocalityPreview); e2e `harta-admin`, `master-a01` |
| GEO | funcțională | Admin, Client, MASTER | GEO-80 geodezic (`lib/geo-eligibility.ts`); e2e `geo80` |
| ANALYT | funcțională | Admin, MASTER | Analize din date reale cu filtre, comparație și CSV (`/admin/analize`, `lib/analytics.ts`), `/cifre`; e2e `analize-pregatire`, `cifre` |
| READY | funcțională | Admin, MASTER | Pregătirea operațională pe 11 criterii, blocaje critice (`/admin/pregatire`, `lib/readiness.ts`) |
| DASH | context | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | Panourile pe rol (Admin › Astăzi, `/cont/manager`, „De făcut azi”, „Comanda mea”, MASTER Control) |
| FILTER | funcțională | Admin, Manager local, Manager zonal, MASTER | Căutarea precomenzilor, filtre și paginare în Admin; filtre în analize (e2e `paginare`) |
| SIM | funcțională | MASTER | MASTER Simulation Center E01–E10 (`/master/simulare`); e2e `economie-simulare` |
| CONFIG | context | MASTER | Configurația versionată din MASTER: schema de furaje, profiluri VAMA, facturare, builder (ciornă) |
| BACKUP | funcțională | Admin, MASTER | Plan de restaurare testat local (`scripts/backup/restore-check.mjs`); copia externă nu e configurată |
| TECH | context | Admin, MASTER | Next.js + PostgreSQL (Neon), PWA, `/admin/diagnostic` |
| LEGAL | funcțională | Admin, Gospodar, MASTER | Legislația (publică și în panouri), registrul fiscal al gospodarului; contabilitatea e externalizată |
| HELP | funcțională | Admin, Manager local, Manager zonal, Gospodar, Client, MASTER | „Ajutor” pe fiecare profil cu manualul rolului (D05), Documentation Center în MASTER |

## Absențe confirmate

- Nu există asistent / agent AI în cod.
- Platforma e doar în română.
- Admin Mobile nu e proiectat (etapa următoare).
