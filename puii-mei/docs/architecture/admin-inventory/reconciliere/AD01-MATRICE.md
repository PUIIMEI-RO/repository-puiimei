# AD01 — matricea de reconciliere (ID ↔ UI ↔ server ↔ test ↔ status)

13.12.2026, Claude Code. Este primul pas din mandatul CP-ADMIN-DESKTOP-20261212: fiecare ID din AD01 (80/80, `../AD01.md`) e comparat cu codul de pe `main`.

**Ce este și ce nu este:** e un audit de cod, nu o implementare. Un ecran sau un mockup nu dovedește că funcția e implementată, iar datele demo nu sunt date reale.

**Statusuri:**
- `IMPLEMENTED`: există în Admin, citește date reale și are test E2E.
- `PARTIAL`: există doar parțial, sau există în alt profil sau numai în MASTER.
- `MISSING`: nu există în cod.
- `BLOCKED`: depinde de o decizie sau de un inventar nevalidat.

**Permisiune (valabil pentru toate rândurile):** paginile Admin sunt protejate pe server cu `requireUser(["admin"])` (`src/app/(panou)/admin/layout.tsx`). Nu există încă o capabilitate VAMA distinctă pentru fiecare funcție AD01. Toate rândurile au deci permisiune de rol, nu de capabilitate (vezi R1 mai jos).

**ICA:** entitățile citite (precomenzi, loturi, gospodării, plăți, ture) trec prin repository-urile din `src/server/repositories`. Nu există încă un mapping explicit ID AD ↔ ICA.

## A. Hartă și organizare teritorială

| ID | Status | Unde (UI / server / test) | Observații |
|---|---|---|---|
| AD01.01 | PARTIAL | MASTER A01 `A01Console` + `A01RealMap`; `FarmsMap` în panoul managerului și pe site | Harta există, dar nu în Admin, iar A01 folosește date demo |
| AD01.02 | PARTIAL | Admin › Zone de livrare (`/admin/zone`); teritorii pe comune la manageri (`server/territory.ts`) | Zone de livrare, nu teritorii aprobate pe hartă |
| AD01.03 | MISSING | – | Managerii zonali nu apar pe hartă |
| AD01.04 | PARTIAL | Comunele managerului (`/admin/utilizatori`, `territory.ts`) | Ca listă, nu pe hartă |
| AD01.05 | PARTIAL | A01 (straturi, demo) | Nu e în Admin |
| AD01.06 | MISSING | – | Nu există starea „în curs de înrolare” pe hartă (există doar cererile de cont / parteneri) |
| AD01.07 | MISSING | – | Nu există conexiuni gospodărie → punct de livrare pe hartă |
| AD01.08 | PARTIAL | Admin › Furaje: „Spațiile de depozitare” (`/admin/furaje`, `server/feed-supply.ts`) | Ca listă, nu pe hartă |
| AD01.09 | MISSING | – | Nu există strat de incidente sau restricții |
| AD01.10 | PARTIAL | Admin › Gospodării › gospodărie › jurnal / plan măsurat | Navigare pe liste; fără drill-down de la hartă națională la țarc |

## B. Producție și capacitate

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.11 | IMPLEMENTED | `/admin/gospodarii`; e2e `admin-command-center`, `navigation` | |
| AD01.12 | PARTIAL | `/admin/cereri-cont`, `/admin/parteneri` | Fără stare „în activare” distinctă |
| AD01.13 | PARTIAL | Astăzi: loturi active cu efective (`server/admin-today.ts`) | Efectiv rezervat/total, nu efectivul real după mortalitate |
| AD01.14 | IMPLEMENTED | `/admin/loturi`, Astăzi › loturi în lucru; e2e `admin-azi`, `overbooking` | |
| AD01.15 | IMPLEMENTED | Astăzi: ziua lotului și progresul (`lotDay`, `growthProgress`); e2e `ciclu-60` | Countdown ca zi X din N |
| AD01.16 | PARTIAL | Capacitatea lotului (`seats`, `lib/capacity.ts`) | Fără distincția proiectată / aprobată |
| AD01.17 | MISSING | – | |
| AD01.18 | IMPLEMENTED | Locuri ocupate pe lot, alertă de supra-ocupare (`seatViolations`); e2e `overbooking` | |
| AD01.19 | IMPLEMENTED | Locuri disponibile pe lot (`server/seats.ts`); e2e `overbooking` | |
| AD01.20 | MISSING | – | |
| AD01.21 | MISSING | – | Există simularea E01–E10 în MASTER, nu proiecția producției în Admin |
| AD01.22 | PARTIAL | Decontul lotului (estimat vs. real, `/admin/loturi`); e2e `decont` | Pe lot, nu agregat |

## C. Monitorizare biologică și resurse

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.23 | PARTIAL | `/admin/monitorizare`: alerte de creștere (`admin-alerts.ts`) | Alerte de lipsă jurnal sau poză; fără procent de completitudine |
| AD01.24 | PARTIAL | Monitorizare: poze la 7 zile | Cântăririle săptămânale nu sunt urmărite distinct |
| AD01.25 | MISSING | – | Referințele de greutate Master nu sunt comparate în Admin |
| AD01.26 | PARTIAL | Jurnalul gospodăriei (admin), mortalitate pe lot | Fără agregare sau alertă de abatere |
| AD01.27 | PARTIAL | `/admin/furaje` (necesar pe lot); e2e `furaje` | Necesar, nu consum real centralizat |
| AD01.28 | PARTIAL | `/admin/furaje` (stocuri) | Fără actualizare live din consumul jurnalului |
| AD01.29 | MISSING | – | Furajele aruncate nu se înregistrează (cerință ML08) |
| AD01.30 | IMPLEMENTED | `/admin/furaje`: necesar corelat cu ziua lotului (`lib/feed-supply.ts` + test unitar); e2e `furaje` | |
| AD01.31 | PARTIAL | „Spațiile de depozitare” (`/admin/furaje`) | Alocarea individuală pe gospodărie nu e completă |
| AD01.32 | MISSING | – | |
| AD01.33 | PARTIAL | Echipamente la gospodar (`/cont/gospodar/echipamente`, `lib/equipment.ts`); vizibile în fișa gospodăriei din Admin | Fără vedere centralizată |
| AD01.34 | PARTIAL | Vizite veterinare în jurnal / monitorizare | Restricțiile medico-veterinare nu sunt modelate |

## D. Echipă și activități operaționale

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.35 | PARTIAL | `/admin/utilizatori` (rolul `manager-zonal`) | Listă de conturi, nu „activi” operațional |
| AD01.36 | PARTIAL | `/admin/utilizatori` (rolul `manager-local`) | La fel |
| AD01.37 | PARTIAL | Comunele pe manager (`territory.ts`) | |
| AD01.38 | PARTIAL | Astăzi › „Necesită atenția ta”; e2e `admin-azi` | Coadă de atenție, nu sarcini cu termen |
| AD01.39 | MISSING | – | Nu există sarcini pentru managerul zonal |
| AD01.40 | MISSING | – | |
| AD01.41 | PARTIAL | Sarcinile gospodarului (`lib/farmer-today.ts`, `care-program.ts`) | Nu se văd centralizat în Admin |
| AD01.42 | MISSING | – | |
| AD01.43 | PARTIAL | Alertele de monitorizare (jurnal întârziat) | Doar pentru jurnal |
| AD01.44 | PARTIAL | Incidente la predare (curier), incidente de echipament; `/admin/livrari` | Fără vedere unică |
| AD01.45 | MISSING | – | |
| AD01.46 | MISSING | – | |

## E. Comenzi, sacrificare și logistică

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.47 | IMPLEMENTED | `/admin` (precomenzi, paginare), `/admin/comenzi/[n]`; e2e `paginare`, `smoke` | |
| AD01.48 | IMPLEMENTED | Locuri pe lot vs. comenzi (`seats`); e2e `overbooking` | |
| AD01.49 | PARTIAL | Data finală pe lot (`/admin/loturi`) | Fără calendar general al sacrificărilor |
| AD01.50 | PARTIAL | `/admin/livrari` (Livrări live, ture) | Calendar pe ture; fără vedere de calendar |
| AD01.51 | PARTIAL | Decontul lotului (kg reale); e2e `decont` | Pe lot |
| AD01.52 | IMPLEMENTED | Alocarea pe lot / țarc (`server/allocation.ts`, `order-pens.ts`); e2e `compensare` | |
| AD01.53 | IMPLEMENTED | Cele 3 coduri QR (`delivery-qr` + test unitar); `/admin/livrari/[id]`; e2e `courier`, `livrare-dovezi` | |
| AD01.54 | IMPLEMENTED | Livrări live: confirmate / neconfirmate; e2e `courier`, `decont-livrare` | |
| AD01.55 | PARTIAL | Incidentele de livrare sunt legate de comandă | Fără listă „comenzi afectate” |
| AD01.56 | IMPLEMENTED | `/admin/sesizari`; e2e `sesizari` | |

## F. Monitorizare financiară și contractuală

Se aplică regula SC-041: încasările sunt ale gospodăriei; ECORATE își urmărește doar onorariul.

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.57 | PARTIAL | Avansuri / plăți pe comandă (`/admin/comenzi`, `server/real-advance.ts`) | Declarativ; fără dovadă bancară |
| AD01.58 | IMPLEMENTED | Avans și sold pe comandă (`avans-actions.ts`, `delivery-settlement`); e2e `decont-livrare`, `compensare` | |
| AD01.59 | PARTIAL | Decontul lotului (puii de o zi, furaj, transport) | Fără categorii centralizate |
| AD01.60 | PARTIAL | Decontul în lei/kg pe lot; e2e `decont` | Pe lot, nu agregat |
| AD01.61 | PARTIAL | MASTER economie E01–E10 (simulare) | Nu din date reale, nu în Admin |
| AD01.62 | PARTIAL | MASTER A07 (onorariu lei/kg, demo) | Nu în Admin |
| AD01.63 | MISSING | – | |
| AD01.64 | PARTIAL | Sold per livrare (`delivery-settlement`) | Fără reconciliere bancară |
| AD01.65 | IMPLEMENTED | `/admin/investitii`; e2e `master-admin` / investitor | Rambursările sunt doar parțial modelate |
| AD01.66 | MISSING | – | Documentele fiscale sunt doar încărcate de gospodar; fără stadiu față de stat |

## G. Aprobări și decizii

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.67 | PARTIAL | Cererile managerului (`/cont/manager/cereri`) | Admin nu le vede centralizat |
| AD01.68 | PARTIAL | Astăzi: lot de aprobat, cont IBAN, prelungire tură | Doar aceste trei tipuri |
| AD01.69 | PARTIAL | Documentele gospodăriei (admin) | Nu sunt atașate cererilor |
| AD01.70 | PARTIAL | Aprobarea lotului, a contului IBAN (MFA) și a prelungirii; e2e `iban`, `mfa` | Motivul respingerii nu e obligatoriu peste tot |
| AD01.71 | MISSING | – | |
| AD01.72 | MISSING | – | |
| AD01.73 | MISSING | – | |

## H. Navigare, analiză și performanță

| ID | Status | Unde | Observații |
|---|---|---|---|
| AD01.74 | IMPLEMENTED | Astăzi: link direct pe fiecare element; e2e `admin-azi`, `navigation` | |
| AD01.75 | PARTIAL | Filtre locale pe pagini (18 pagini cu `searchParams`) | Fără filtru global |
| AD01.76 | MISSING | – | Admin Mobile nu e proiectat |
| AD01.77 | MISSING | – | Fără asistent AI |
| AD01.78 | IMPLEMENTED | Audit cu lanț de amprente (`audit-core` + test unitar); e2e `audit` | Interogările (citirile) nu sunt auditate |
| AD01.79 | PARTIAL | Paginare / agregate (`store.aggregate`, `paginare`) | IPS01 neformalizat |
| AD01.80 | MISSING | – | |

## Total AD01

| Status | Număr |
|---|---:|
| IMPLEMENTED | 16 |
| PARTIAL | 41 |
| MISSING | 23 |
| **Total** | **80** |

## Riscuri și următorii pași
- **R1 (VAMA):** funcțiile Admin sunt protejate pe rol, nu pe capabilitate. Trebuie definit un cod de capabilitate pentru fiecare grup AD01.A–H în VAMA și verificat pe server prin Librarian. **Rezolvat 13.12.2026:** capabilități VAMA pe funcție (D12, `src/lib/ica/admin-caps.ts`).
- **R2 (date demo):** harta (A01) și economia (A07, E01–E10) sunt în MASTER, pe date demo. În Admin trebuie să vină din date reale.
- **R3 (lipsuri de model):** sarcinile managerilor, inspecțiile, restricțiile veterinare, furajele aruncate și escaladarea către MASTER nu au încă entități.
- **Următorul pas propus:** AD02–AD18 în același format, apoi ordinea de implementare. Prioritatea propusă e hartă reală în Admin, sarcini și aprobări unificate, capabilități VAMA.
