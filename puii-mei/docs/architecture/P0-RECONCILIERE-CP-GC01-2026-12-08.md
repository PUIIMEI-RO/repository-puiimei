# P0 — Reconciliere CP-GC01 cu codul (as-built la a71b3b2 + PR-uri deschise)

> Revizie 11.12.2026: document istoric; decizia CP-PROD-APR-20261211 prevalează prospectiv (60 zile, furaje integral per țarc, depozite temporare exclusiv furaje).

Data: 08.12.2026 · Autor: Claude · Sursă: CHECKPOINT-G01-G09-C01-2026-12-08.md, mandatul P0–P7 (#62).
Coloane distincte: **aprobat** (funcțional, fondator) ≠ **implementat** ≠ **testat** ≠ **publicat**. Status cod:
as-built / parțial / lipsă / de blocat. Nu e inventar exhaustiv; se completează la fiecare fază.

| ID | Cerință (rezumat) | Cod azi (fișiere) | Status | Fază |
|---|---|---|---|---|
| SEC | MASTER ≠ Admin, fără auto-promovare | `master-access.ts`, `session.ts`, `auth.ts`, `/master/**` | **implementat în P0 (acest PR)**, testat GC-01 (unit + E2E) | P0 |
| G01 | Profil public gospodărie, proiecție unică | `(site)/gospodarii/[slug]`, hărți Leaflet (#155) | as-built (de verificat lista câmpurilor publice) | P7 |
| G02 | Dosar administrativ, IBAN prin flux autorizat | `admin/gospodarii`, `server/iban.ts` (ADR-009) | parțial (fără mandat / versiuni de document unitare) | P1/P7 |
| G03 | Înrolare: măsurare manager → deviz → finanțare → verificare → activare | `cont/manager/cereri`, `funding-state.ts` (#145) | parțial (măsurarea e declarativă, fără DXF) | P1 |
| G04 / GIS-01 | Plan măsurat DXF, CRS, versiuni, anexă contract | `src/lib/gis/*`, `server/measurements.ts`, manager / admin / anexă | **spike P1b** (ADR-014, GC-03 unit + E2E); deschise: TransDatRO, contract semnat | P1 |
| GEO-80 | 80 km **geodezic**, fail closed fără coordonate, pe toate punctele de decizie | `lib/distance-rule.ts` = km **rutieri**; folosit **doar în simulare** (`simulation/engine.ts`) | **de blocat** la a71b3b2 → **implementat în P1a** (ADR-013, `geo80.spec.ts`); rămân sursa exactă DXF și schimbarea adresei | P1 |
| G05 | Țarc permanent, ocupare, 3 timeline-uri, ciclu 70, rotație 14 | `order-pens.ts`, `growth-log.ts`, `client-remote.ts` (`cycleDays = 60` implicit), #159 (draft: sezon + confirmare pe țarc) | parțial (țarcuri derivate din comenzi, fără ID permanent; fără rotație 14; 60 hardcodat) | P2 |
| G06 | Echipamente, mentenanță preventivă / corectivă | doar mențiuni în texte / demo (`master/demo-data.ts`) | **lipsă** | P3 |
| G07 | Capacitate teoretică / aprobată / operațională / comercială, hold-uri, fără oversell | `seats.ts` / `seats-core.ts`, `allocation.ts` (lot + țarcuri de 40) | parțial (fără hold-uri pe motiv, fără resurse comune) | P3 |
| G08 / ECO-MORT | Rezervă din avans, compensare, fără suprataxă; KPI normalizați | `economy-v2.ts`, `settlement.ts`, `metrics-read-model.ts`, mortalitate în jurnal | parțial (fără registru rezervă / compensare) | P4 |
| G09 / GPS-LOG | Hartă 4 niveluri, arce; GPS curier la ridicare / predare / cerere | `geo.ts` + Leaflet (#155), `courier-session.ts` | parțial (hartă fără niveluri / straturi; fără poziții curier) | P5 |
| C01 | Profil client canonic, sesiune pe comandă vs OTP profil, fără dubluri | `client-remote.ts` (#157), PIN atomic (SEC-007), conturi `client` legate după e-mail | parțial (legare după e-mail neverificat = de schimbat; fără OTP profil) | P6 |
| PR | #158 palete roluri (gata), #159 jurnal pe sezon (draft), #160 docs CP-GC01 (draft) | — | de unit în ordinea: #160 → #158 → #159 (după rebase) | P0 |

## Contradicții înregistrate
1. **GEO-80 rutier vs geodezic**: `distance-rule.ts` spune „RUTIERI (nu linie dreaptă)”; CP-GC01 cere geodezic, rutier
   separat pentru logistică. Prevalează CP-GC01 → P1 (cu păstrarea deciziilor contractuale anterioare).
2. **Ciclu 60 vs 70**: codul și textele au 60 zile; CP-GC01 = 70 planificate, fără hardcodare → P2.
3. **Legarea clientului după e-mail** (Admin › Utilizatori, #145) contrazice C01 → **rezolvat în P6a** (ADR-019).
4. **MASTER = orice admin**: rezolvat în P0 (ADR-012).
