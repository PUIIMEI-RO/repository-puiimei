# PUII MEI — D10 Technical Administration

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Inventar infrastructură
Domeniu puiimei.ro; repo PUIIMEI-RO/repository-puiimei (din 13.12.2026; fost Masteryourh/Masteryourh), proiect puii-mei; Vercel și Neon raportate anterior. Verifică mediile, versiunile runtime, configurări DNS, ownership, servicii active și contracte înainte de operare. Registru: serviciu, proprietar, mediu, versiune, cost, responsabil, procedură de acces și recuperare. Secrete în manager dedicat, niciodată în documente.

## Administrare
Acces nominal, aprobări pentru schimbări, inventar dependențe, monitorizare și jurnal. Modificări mai întâi în mediu de test, testare și plan de revenire; producție numai cu aprobare explicită. Runbook exact și configurații verificate rămân de completat de Claude.

## Checkpoint R/C — 30.11.2026
- Specificație transversală: [D18](../D18_Risk_Management_Continuity/README.md). Integrare conceptuală; implementarea și validarea rămân distincte.

## Actualizare CP-GC01 — 08.12.2026
Spike DXF/CRS și poziție GPS la cerere înainte de dependențe noi; fără migrare producție sau ramură Neon neautorizată. Date exacte private, fișiere originale, versiuni, verificare backup și rollback.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
DEMO exclusiv date sintetice, mock plăți/e-mail/SMS; nu reset/migrare/deploy fără autorizare separată.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## Migrarea repository-ului (13.12.2026, Claude)
`Masteryourh/Masteryourh` → **`PUIIMEI-RO/repository-puiimei`** (organizație, privat). Istoricul, branch-urile (142) și
PR-urile s-au păstrat. Ultimul commit pe `main` e `20a1e6f` (#188). GitHub redirecționează adresele vechi, dacă nu se
creează din nou un repository cu numele vechi.

Audit după migrare (verificat prin API):

| Element | Stare | Notă |
|---|---|---|
| Aplicația Claude pe organizație | OK | instalată de fondator; repository-ul se clonează și se citește |
| GitHub Actions | OK (13.12) | facturarea a fost rezolvată de fondator; CI (Lint/TS/build, E2E) rulează și trece |
| Protecția ramurii `main` | indisponibilă | pe un repository privat cere GitHub Pro (plătit); regula de lucru rămâne „fără merge fără aprobarea fondatorului” |
| Secrete / variabile / permisiuni Actions / webhook-uri | neverificate din Claude | proxy-ul sesiunii nu permite aceste căi. Workflow-urile folosesc: `NEON_API_KEY`, `PROD_ADMIN_USER`, `PROD_ADMIN_PASSWORD` (secrete), `NEON_PROJECT_ID`, `NEON_API_KEY_CREATED` (variabile). La transfer se mută doar cele ale repository-ului; de verificat în Settings. |
| Vercel | OK (13.12) | reconectat de fondator la `PUIIMEI-RO/repository-puiimei`; `main` `7462a45` publicat („Deployment has completed”) |
| Neon | OK (13.12) | cheie API nouă în secretul `NEON_API_KEY`; workflow-ul „Verificări infrastructură” (rularea 49093957570) trece |
| Referințe în cod / documente | actualizate | `scripts/neon/branch-lifecycle.ts` (din `GITHUB_REPOSITORY`), TEAM-WORKFLOW, INFRA-AUTORIZARI, D10, README din rădăcină |
| Notion | OK (13.12) | linkurile spre GitHub actualizate pe 18 pagini |
| ChatGPT | OK (13.12) | fondatorul a autorizat organizația PUIIMEI-RO în conectorul GitHub |
