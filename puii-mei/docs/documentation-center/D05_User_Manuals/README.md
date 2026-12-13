# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Manuale individuale
Conectare prin ruta confirmată și credențiale furnizate securizat; conturi DEMO izolate în curs de implementare. Nu utiliza date reale în DEMO. Pentru fiecare profil: atribuții, ecrane, câmpuri, acțiuni și limite din specificația aferentă. Capturile reale și URL-urile se completează după verificare.

- [Website_public](M01_Website_public.md)
- [Administrator](M02_Administrator.md)
- [Manager_local](M03_Manager_local.md)
- [Gospodar](M04_Gospodar.md)
- [Client](M05_Client.md)
- [Curier](M06_Curier.md)
- [Investitor](M07_Investitor.md)
- [Asistent](M08_Asistent.md)
- [Aprovizionare](M09_Aprovizionare.md)
- [Financiar](M10_Financiar.md)
- [Inspector](M11_Inspector.md)
- [Medic_veterinar](M11_Medic_veterinar.md)
- [Operator_AI](M12_Operator_AI.md)
- [Manager_regional](M13_Manager_regional.md)
- [Customer_Care](M14_Customer_Care.md)
- [Marketing](M15_Marketing.md)
- [Juridic](M16_Juridic.md)
- [MASTER](MASTER.md)

## Notificări în aplicație (as-built, 30.11.2026)
În antetul fiecărui cont, clopoțelul arată câte notificări necitite ai și deschide lista (`/notificari`; adminul:
`/admin/notificari`): cele mai noi 100, „ATENȚIE” pentru excepții, legătura spre locul potrivit, „Marchează toate citite”
sau „Marchează citită” pe fiecare. Adminii primesc ce primeau pe e-mail;
gospodarii și managerii comunei, mesajele gospodăriei; clientul cu cont, evenimentele comenzii. Nu pleacă mesaje reale în DEMO.

## Hărți (as-built, 30.11.2026)
Peste tot unde apare o gospodărie sau un teritoriu, harta e reală (OpenStreetMap), cu comutator Hartă / Satelit și
previzualizarea zonei localității. Când localitatea nu e găsită, harta arată zona județului și scrie „aproximativ”.

## Actualizare CP-GC01 — 08.12.2026
Manualele pe rol actualizate cu cerințe țintă; AS-BUILT rămâne generat exclusiv din cod. C01 profil unic, OTP și cheie comandă distinctă.

Sursă normativă: [Baseline G/C01](../../architecture/CHECKPOINT-G01-G09-C01-2026-12-08.md). [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-2026-12-08.md). Validat funcțional, nu implementat implicit.

## Actualizare CP-GC08 — 09.12.2026
Manual client C01–C08 complet; acces la fiecare sesiune, mobil/desktop. Rolele operează aceleași cartonașe, nu copii.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

## CP-ADMIN-DESKTOP-20261212 — surse, mandat și verificare
AD01–AD18, REC 36/36, ICA și Admin Desktop aprobate funcțional. ML01–ML12: 481; MZ01–MZ12: 915. Aprobările nu echivalează cu implementare. Inventarele literale pe sub-ID nu sunt integral recuperate; nu le reconstrui/renumerota, păstrează ML10 excluderile originale. Aplică prospectiv deciziile CP-PROD-APR și ECO-MORT: ciclu 60 zile, aprovizionare integrală per țarc, depozite temporare numai furaje, rezervă mortalitate 11% versionată doar în avans. Admin operațional integral; Master exclusiv configurație structurală; VAMA server-side. [Checkpoint verificat](../../architecture/CP-VERIFICARE-20261212.md) · [ML/MZ original](../../architecture/CHECKPOINT-ML-MZ-2026-12-10.md) · [Mandat Admin Desktop original](../../architecture/CP-ADMIN-DESKTOP-20261212.md). Următoarea etapă: Admin Mobile. Fără merge/deploy din mandatul documentar.
