# ADR-028 – CP-PROD-APR-20261211, pasul 1: ciclul implicit de 60 de zile, fără modificări retroactive

Data: 11.12.2026 · Stare: propus (PR #185) · Decizia fondatorului: `CP-PROD-APR-20261211.md` (GL-PROD-001)

## Decizie
- **Politica centralizată** `CYCLE_POLICY` (`G05-CICLU`), versiunea `2026-12-11`: `plannedDays` = 60. Loturile noi
  primesc implicit 60 de zile. Durata e planificată și **nu** e o autorizație automată de sacrificare.
- **Fără modificări retroactive.** Fiecare lot își păstrează `growthDays`. Loturile începute, contractele active și
  datele istorice de 70 de zile (referința economică E01, `REFERENCE_CYCLE`) rămân neschimbate. Un lot vechi de 70 de
  zile continuă să fie îngrijit până la ziua 70.
- **Migrare explicită.** Admin › Loturi › „Loturi neîncepute cu durata veche” listează loturile neîncepute cu durata
  ≠ 60. Pentru fiecare:
  - fără rezervări: se poate trece la 60 de zile, cu codul lotului scris pentru confirmare. Pasul se auditează
    (`admin.loturi.migrateCycle`, de la → la, versiunea politicii);
  - cu rezervări: nu se migrează aici. Termenele sunt în contracte, deci mutarea cere o modificare de contract (C02).

  Garda se reverifică pe server la confirmare (`src/lib/cycle-migration.ts`, `src/server/cycle-migration.ts`).
- **Ziua lotului** se numără pe calendarul României (`calendarDaysSince`, #184): ziua 60 are pași de îngrijire,
  ziua 61 nu. Faza de interior e 1–21, cea de exterior 22–60. Rotația rămâne de 14 poziții, în circuit închis.

## Rămâne (pașii următori din CP-PROD-APR)
- **GL-APR-001:** necesarul de furaje pe țarc și fază = efectivul confirmat × necesarul aprobat pe pui și fază. Schema
  pe 60 de zile o calibrează Master și o validează un specialist; nu se inventează cantități. Recepția integrală și
  spațiul de depozitare verificat sunt gărzi ale pornirii lotului. Stocurile sunt pe gospodărie / țarc / fază, cu
  trasabilitatea lot furaj → țarc → lot pui.
- **Spațiul de depozitare a furajelor** intră în investiția inițială și în verificarea activării gospodăriei.
- **GL-LOG-001:** puii merg doar pe traseul gospodărie → curier frigorific → client. Rutele cu depozit se blochează
  pentru pui (inclusiv API și misiuni); depozitele temporare sunt doar pentru furaje (AD09).
