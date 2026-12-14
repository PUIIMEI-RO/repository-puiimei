# ML03 — matricea de reconciliere (Manager local, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../role-inventory/ML03.md` (32 funcționalități, text original). Suprafața evaluată: **Manager local** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 13 (41%) |
| MISSING-AUTO | 18 |
| MISSING (confirmat) | 1 |
| **Total** | **32** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| Planificare și identificare | 4 | 0 (0%) |
| Măsurători și documentație topografică | 10 | 6 (60%) |
| Verificarea infrastructurii | 7 | 3 (43%) |
| Constatări și documentare | 6 | 2 (33%) |
| Trasabilitate și control | 5 | 2 (40%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| ML03.01 | Programarea inspecției | MISSING-AUTO | – |
| ML03.02 | Selectarea tipului de inspecție | MISSING-AUTO | – |
| ML03.03 | Identificarea gospodăriei și istoricul vizitelor | MISSING-AUTO | doar context: GOSP |
| ML03.04 | Confirmarea prezenței managerului prin GNSS | MISSING-AUTO | doar context: MGR |
| ML03.05 | Colectarea coordonatelor cu echipament topografic extern | PARTIAL-AUTO | EQUIP |
| ML03.06 | Importul fișierelor DXF și identificarea sistemului de coordonate | PARTIAL-AUTO | LAND |
| ML03.07 | Delimitarea conturului gospodăriei | MISSING-AUTO | doar context: GOSP |
| ML03.08 | Delimitarea suprafețelor utile și restricționate | MISSING-AUTO | – |
| ML03.09 | Identificarea construcțiilor și infrastructurii | PARTIAL-AUTO | EQUIP |
| ML03.10 | Calculul automat al suprafețelor | MISSING-AUTO | – |
| ML03.11 | Poziționarea țarcurilor și adăposturilor | PARTIAL-AUTO | TARC, EQUIP |
| ML03.12 | Proiectarea celor 14 poziții de rotație | PARTIAL-AUTO | TARC |
| ML03.13 | Verificarea suprapunerilor și a circuitului de rotație | PARTIAL-AUTO | TARC |
| ML03.14 | Generarea planului topografic pentru anexa contractuală | MISSING-AUTO | există în alt panou: CONTR, ANALYT |
| ML03.15 | Verificarea alimentării cu apă | MISSING-AUTO | – |
| ML03.16 | Verificarea alimentării cu energie | MISSING-AUTO | – |
| ML03.17 | Verificarea accesului logistic | MISSING-AUTO | – |
| ML03.18 | Verificarea spațiilor interioare și exterioare | MISSING-AUTO | – |
| ML03.19 | Verificarea echipamentelor și dotărilor | PARTIAL-AUTO | EQUIP |
| ML03.20 | Checklist de biosecuritate și condiții de igienă | PARTIAL-AUTO | VET |
| ML03.21 | Calculul capacității propuse conform regulilor aprobate | PARTIAL-AUTO | CAP |
| ML03.22 | Fotografii și materiale video georeferențiate | PARTIAL-AUTO | LOG |
| ML03.23 | Observații și constatări în teren | MISSING-AUTO | – |
| ML03.24 | Înregistrarea neconformităților | PARTIAL-AUTO | INC |
| ML03.25 | Propunerea măsurilor de remediere și a termenelor | MISSING-AUTO | – |
| ML03.26 | Generarea raportului de inspecție | MISSING-AUTO | există în alt panou: ANALYT |
| ML03.27 | Confirmarea electronică a raportului de către participanți | MISSING-AUTO | există în alt panou: ANALYT |
| ML03.28 | Versionarea măsurătorilor și planurilor | MISSING-AUTO | – |
| ML03.29 | Compararea situației actuale cu inspecțiile anterioare | MISSING-AUTO | – |
| ML03.30 | Transmiterea raportului către Admin pentru aprobare | PARTIAL-AUTO | TASK |
| ML03.31 | Istoric, audit și exporturi autorizate | PARTIAL-AUTO | DOC |
| ML03.32 | Asistent AI contextual pentru procedura de inspecție | MISSING | Nu există asistent / agent AI în cod. |
