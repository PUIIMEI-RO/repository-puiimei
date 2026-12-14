# M01 — matricea de reconciliere (MASTER, pre-clasificare 14.12.2026)

Generat de `scripts/docs/reconciliere.mjs` din `../master-inventory/M01.md` (100 funcționalități, text original). Suprafața evaluată: **MASTER** — contează doar componentele disponibile acestui rol. Codurile din coloana „Componente” sunt în `CATALOG.md`. `PARTIAL-AUTO` = o componentă atinge funcționalitatea, nu că o acoperă integral.

| Status | Număr |
|---|---:|
| PARTIAL-AUTO (atinsă în cod) | 32 (32%) |
| MISSING-AUTO | 62 |
| MISSING (confirmat) | 6 |
| **Total** | **100** |

## Pe secțiuni

| Secțiune | Funcționalități | Atinse în cod |
|---|---:|---:|
| M01.01 | 10 | 2 (20%) |
| M01.02 | 10 | 5 (50%) |
| M01.03 | 10 | 3 (30%) |
| M01.04 | 10 | 1 (10%) |
| M01.05 | 10 | 6 (60%) |
| M01.06 | 10 | 7 (70%) |
| M01.07 | 10 | 0 (0%) |
| M01.08 | 10 | 0 (0%) |
| M01.09 | 10 | 4 (40%) |
| M01.10 | 10 | 4 (40%) |

## Funcționalități

| ID | Funcționalitate | Status | Componente / motiv |
|---|---|---|---|
| M01.01.01 | Harta centrală interactivă a ecosistemului | PARTIAL-AUTO | MAP |
| M01.01.02 | Vizualizarea tuturor zonelor și teritoriilor | MISSING-AUTO | – |
| M01.01.03 | Vizualizarea gospodăriilor active | MISSING-AUTO | doar context: GOSP |
| M01.01.04 | Vizualizarea gospodăriilor în curs de înrolare | MISSING-AUTO | doar context: GOSP; există în alt panou: ENROL |
| M01.01.05 | Vizualizarea teritoriilor fără acoperire | MISSING-AUTO | – |
| M01.01.06 | Vizualizarea managerilor zonali și locali | MISSING-AUTO | doar context: MGR |
| M01.01.07 | Vizualizarea fluxurilor dintre gospodării și clienți | MISSING-AUTO | doar context: GOSP, ORD |
| M01.01.08 | Vizualizarea infrastructurii fizice | MISSING-AUTO | există în alt panou: EQUIP |
| M01.01.09 | Vizualizarea incidentelor geografice | PARTIAL-AUTO | MAP, ANALYT |
| M01.01.10 | Navigarea de la nivel național până la nivel de țarc | MISSING-AUTO | există în alt panou: TARC |
| M01.02.01 | Numărul total de gospodării | MISSING-AUTO | doar context: GOSP |
| M01.02.02 | Numărul total de persoane implicate | MISSING-AUTO | – |
| M01.02.03 | Numărul total de clienți | MISSING-AUTO | doar context: ORD |
| M01.02.04 | Capacitatea totală aprobată | PARTIAL-AUTO | CAP |
| M01.02.05 | Capacitatea ocupată | PARTIAL-AUTO | CAP |
| M01.02.06 | Capacitatea disponibilă | PARTIAL-AUTO | CAP |
| M01.02.07 | Numărul comenzilor active | MISSING-AUTO | – |
| M01.02.08 | Cantitatea contractată | PARTIAL-AUTO | CONTR |
| M01.02.09 | Cantitatea livrată | MISSING-AUTO | – |
| M01.02.10 | Indicatorii de creștere a businessului | PARTIAL-AUTO | ANALYT |
| M01.03.01 | Valoarea totală a comenzilor | MISSING-AUTO | – |
| M01.03.02 | Avansurile încasate | MISSING-AUTO | există în alt panou: PAY |
| M01.03.03 | Soldurile de regularizat | MISSING-AUTO | există în alt panou: PAY |
| M01.03.04 | Cheltuielile operaționale | MISSING-AUTO | doar context: ECON; există în alt panou: EXPENSE |
| M01.03.05 | Veniturile companiei | MISSING-AUTO | doar context: ECON |
| M01.03.06 | Profitabilitatea gospodăriilor | MISSING-AUTO | doar context: GOSP, ECON |
| M01.03.07 | Remunerațiile personalului operațional | MISSING-AUTO | – |
| M01.03.08 | Investițiile și rambursările | PARTIAL-AUTO | INV |
| M01.03.09 | Obligațiile fiscale | PARTIAL-AUTO | LEGAL |
| M01.03.10 | Alertele și neconcordanțele financiare | PARTIAL-AUTO | ECON, NOTIF |
| M01.04.01 | Loturile active | MISSING-AUTO | doar context: LOT |
| M01.04.02 | Efectivele reale de pui | MISSING-AUTO | doar context: LOT |
| M01.04.03 | Calendarul ciclurilor de creștere | MISSING-AUTO | doar context: LOT |
| M01.04.04 | Countdown pentru fiecare lot | MISSING-AUTO | doar context: LOT |
| M01.04.05 | Necesarul de aprovizionare | MISSING-AUTO | există în alt panou: SUPPLY |
| M01.04.06 | Controalele veterinare | MISSING-AUTO | există în alt panou: VET |
| M01.04.07 | Calendarul sacrificărilor | PARTIAL-AUTO | SLAUGHTER |
| M01.04.08 | Calendarul livrărilor | MISSING-AUTO | există în alt panou: DELIV |
| M01.04.09 | Incidentele operaționale | MISSING-AUTO | există în alt panou: INC |
| M01.04.10 | Gradul de respectare a procedurilor | MISSING-AUTO | – |
| M01.05.01 | Numărul cartonașelor definite | PARTIAL-AUTO | VAMA |
| M01.05.02 | Numărul cartonașelor active | PARTIAL-AUTO | VAMA |
| M01.05.03 | Numărul tipurilor de informații | MISSING-AUTO | – |
| M01.05.04 | Numărul instanțelor de cartonașe | PARTIAL-AUTO | VAMA |
| M01.05.05 | Starea conexiunilor dintre cartonașe | PARTIAL-AUTO | VAMA |
| M01.05.06 | Conexiunile nefuncționale | MISSING-AUTO | – |
| M01.05.07 | Cartonașele fără conexiuni obligatorii | PARTIAL-AUTO | VAMA |
| M01.05.08 | Integritatea structurii bazei de date | MISSING-AUTO | – |
| M01.05.09 | Modificările structurale recente | MISSING-AUTO | – |
| M01.05.10 | Acces direct la configuratorul ICA | PARTIAL-AUTO | VAMA, CONFIG |
| M01.06.01 | Utilizatorii activi | PARTIAL-AUTO | USER |
| M01.06.02 | Distribuția utilizatorilor pe roluri | PARTIAL-AUTO | USER |
| M01.06.03 | Sesiunile active | PARTIAL-AUTO | USER |
| M01.06.04 | Accesările recente | MISSING-AUTO | – |
| M01.06.05 | Solicitările de acces respinse | MISSING-AUTO | – |
| M01.06.06 | Conflictele de permisiuni | PARTIAL-AUTO | VAMA |
| M01.06.07 | Accesările neobișnuite | MISSING-AUTO | – |
| M01.06.08 | Modificările recente ale permisiunilor | PARTIAL-AUTO | VAMA |
| M01.06.09 | Gradul de acoperire a regulilor VAMA | PARTIAL-AUTO | VAMA |
| M01.06.10 | Acces direct la configuratorul VAMA | PARTIAL-AUTO | VAMA, CONFIG |
| M01.07.01 | Starea aplicațiilor și serviciilor | MISSING-AUTO | doar context: TECH |
| M01.07.02 | Starea bazei de date | MISSING-AUTO | – |
| M01.07.03 | Starea sistemului de stocare | MISSING-AUTO | există în alt panou: STOCK |
| M01.07.04 | Starea API-urilor | MISSING-AUTO | doar context: TECH |
| M01.07.05 | Disponibilitatea platformei | MISSING-AUTO | – |
| M01.07.06 | Timpii de răspuns | MISSING-AUTO | – |
| M01.07.07 | Consumul de resurse | MISSING-AUTO | – |
| M01.07.08 | Costurile infrastructurii | MISSING-AUTO | doar context: ECON; există în alt panou: EQUIP |
| M01.07.09 | Starea copiilor de siguranță | MISSING-AUTO | – |
| M01.07.10 | Erorile tehnice active | MISSING-AUTO | – |
| M01.08.01 | Registrul asistenților AI | MISSING | Nu există asistent / agent AI în cod. |
| M01.08.02 | Starea automatizărilor | MISSING-AUTO | există în alt panou: TASK |
| M01.08.03 | Procesele automate în execuție | MISSING-AUTO | – |
| M01.08.04 | Procesele automate eșuate | MISSING-AUTO | – |
| M01.08.05 | Acțiunile AI care necesită aprobare | MISSING | Nu există asistent / agent AI în cod. |
| M01.08.06 | Consumul de resurse AI | MISSING | Nu există asistent / agent AI în cod. |
| M01.08.07 | Costurile serviciilor AI | MISSING | Nu există asistent / agent AI în cod. |
| M01.08.08 | Istoricul acțiunilor AI | MISSING | Nu există asistent / agent AI în cod. |
| M01.08.09 | Asistentul contextual al dashboardului | MISSING-AUTO | doar context: DASH |
| M01.08.10 | Acces direct la configuratorul AI | MISSING | Nu există asistent / agent AI în cod. |
| M01.09.01 | Jurnalul global de activitate | MISSING-AUTO | există în alt panou: LOG |
| M01.09.02 | Acțiunile utilizatorilor privilegiați | PARTIAL-AUTO | USER |
| M01.09.03 | Modificările configurațiilor businessului | MISSING-AUTO | doar context: CONFIG |
| M01.09.04 | Modificările arhitecturii ICA | PARTIAL-AUTO | VAMA |
| M01.09.05 | Modificările regulilor VAMA | PARTIAL-AUTO | VAMA |
| M01.09.06 | Rezultatele verificărilor de reconciliere | MISSING-AUTO | – |
| M01.09.07 | Incidentele de securitate | MISSING-AUTO | există în alt panou: INC |
| M01.09.08 | Alertele critice centralizate | PARTIAL-AUTO | NOTIF |
| M01.09.09 | Deciziile Master în așteptare | MISSING-AUTO | – |
| M01.09.10 | Istoricul versiunilor sistemului | MISSING-AUTO | doar context: CONFIG |
| M01.10.01 | Personalizarea dashboardului | MISSING-AUTO | doar context: DASH |
| M01.10.02 | Activarea și dezactivarea modulelor vizuale | MISSING-AUTO | – |
| M01.10.03 | Reordonarea cartonașelor informative | PARTIAL-AUTO | VAMA |
| M01.10.04 | Configurarea indicatorilor afișați | PARTIAL-AUTO | ANALYT, CONFIG |
| M01.10.05 | Filtrarea globală pe perioade | PARTIAL-AUTO | FILTER |
| M01.10.06 | Filtrarea globală geografică | PARTIAL-AUTO | MAP, ANALYT, FILTER |
| M01.10.07 | Salvarea configurațiilor de vizualizare | MISSING-AUTO | doar context: CONFIG |
| M01.10.08 | Navigarea pe categorii funcționale | MISSING-AUTO | – |
| M01.10.09 | Acces rapid la ferestrele paginii din bara dreaptă | MISSING-AUTO | – |
| M01.10.10 | Selectarea limbii română sau engleză | MISSING-AUTO | – |
