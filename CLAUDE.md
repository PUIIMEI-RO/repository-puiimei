# Instrucțiuni pentru Claude – proiectul Puii mei

- Comunicarea cu utilizatorul se face în **română**; tot textul din site e în română.
- Codul site-ului e în `puii-mei/` (vezi și `puii-mei/AGENTS.md` pentru regulile Next.js).
- La începutul unei conversații noi citește `puii-mei/docs/istoric-conversatie.md` (ce s-a construit, decizii,
  setări), `puii-mei/docs/plan-platforma.md` și `puii-mei/docs/sugestii.md`.

## Sugestii uitate

- Lista se află în `puii-mei/docs/sugestii.md`.
- **Orice sugestie sau propunere la care utilizatorul nu răspunde** (schimbă subiectul, o ignoră sau nu o aprobă
  explicit) se adaugă automat în listă, la secțiunea potrivită, cu data. Lista se actualizează în același commit cu
  lucrul curent.
- Ce se rezolvă se bifează (`[x]`) sau se scoate din listă.
- La expresia **„sugestii uitate”**: citește lista și spune-i utilizatorului ce a rămas deschis, grupat, pe scurt.

## Coordonarea cu ChatGPT

- Utilizatorul a cerut (23 nov. 2026): **ChatGPT se ține mereu la curent cu progresul**, fără să mai fie cerut.
  După fiecare PR deschis / unit sau pas important, Claude scrie pe GitHub un comentariu de stadiu (în PR-ul curent):
  ce s-a făcut, teste, ce e deschis, următorul pas. Regulile de lucru: `puii-mei/docs/TEAM-WORKFLOW.md`.

## Documentație (regulă permanentă, fondator 30.11.2026)
- **Nicio modificare funcțională a platformei fără actualizarea documentației aferente** din
  `puii-mei/docs/documentation-center/` (D01–D17), în același PR.
- Documentele AS-BUILT (roluri, rute, dicționar DB) se regenerează cu `npm run docs:as-built`; testul
  `src/lib/docs/as-built.test.ts` pică dacă sunt învechite.
- Documentation Center e în MASTER (`/master/docs`); fiecare cont are „Ajutor” cu manualul profilului (D05).

## Actualizare CP-GC01 — 08.12.2026
Mandat activ înainte de C02: citește [baseline](puii-mei/docs/architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md) și [mandat de execuție](puii-mei/docs/architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md); actualizează documentele și PR62 cu dovezi.

## Actualizare CP-GC08 — 09.12.2026
Mandatul CP-GC08 extinde CP-GC01: C02–C08 sunt acum autorizate funcțional. Folosește P0–P8 și GC08-01..20; fără merge/deploy/migrare producție, plăți reale sau reset.
[Baseline integral](puii-mei/docs/architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](puii-mei/docs/documentation-center/D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](puii-mei/docs/architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## Checkpoint 12.12.2026 — Admin Desktop / ML–MZ
Citește înainte de modificări `puii-mei/docs/architecture/CP-VERIFICARE-20261212.md`, `CP-ADMIN-DESKTOP-20261212.md` și `CHECKPOINT-ML-MZ-2026-12-10.md` din același director. Păstrează toate aprobările și ID-urile originale, raportează lipsurile de sursă ca BLOCKED_SOURCE_MISSING; nu inventa implementări sau inventare. Regulile mai noi din #185 prevalează prospectiv. Fără merge/deploy din checkpoint documentar.
