# ADR-015 — Ciclul planificat de 70 de zile și rotația de vară în 14 amplasamente

> Revizie 11.12.2026: document istoric; decizia CP-PROD-APR-20261211 prevalează prospectiv (60 zile, furaje integral per țarc, depozite temporare exclusiv furaje).

Data: 09.12.2026 · Stare: acceptat (P2a din CP-GC01-20261208) · Teste: GC-04 (parțial: planul; confirmarea pe țarc în P2b)

## Context
CP-GC01 §4 (G05): 70 de zile planificate (nu autorizație automată de sacrificare); rotație de vară pe 14 amplasamente
adiacente, circuit închis (14 → 1), poziția = ((zi − 1) mod 14) + 1, ziua 1 = amplasarea inițială, ziua 15 = revenire,
5 rotații în 70 de zile; fără GPS zilnic, confirmare cu fotografie / oră; de validat veterinar înainte de pilot.
As-built: `GROWTH.growthDays = 60` și mai multe valori 60 scrise direct (client, comanda, programul de îngrijire, DEMO).

## Decizie
- `src/lib/rotation.ts` (pur): politica versionată `CYCLE_POLICY` (`G05-CICLU@2026-12-09`: 70 zile, 14 poziții, rotația
  de la ziua 1), `plannedPosition`, `completedRotations`, `rotationPlan`, `validCircuit`.
- `GROWTH.growthDays` vine din politică (70); fiecare lot își păstrează `growthDays` (loturile existente rămân cum au fost
  create). Valorile 60 scrise direct au fost înlocuite cu durata lotului sau cu politica. Textele publice: „~70 de zile”.

- P2b: jurnalul arată pe țarc amplasamentul zilei (`penPlannedPosition`, ziua lotului = vârsta + 1); „Am mutat țarcul”
  cere fotografie, nu mai cere GPS; serverul calculează și păstrează `position` (clientul nu o poate alege). Momentul de
  început al mutărilor rămâne cel decis pe 04.12 (#159: vara de la ziua 21), poziția urmează formula CP-GC01.

## Contradicție înregistrată (de decis de fondator / veterinar)
CP-GC01 numără rotația de la ziua 1 a lotului, dar modelul publicat spune „primele 21 de zile la interior”. Politica are
`rotationStartDay` (implicit 1, ca în CP); dacă rotația începe la ieșirea pe pășune, devine 22 fără alt cod.
