# REC — reconcilierea funcțională AD01–AD18

Sursa: mesajul ChatGPT [67] (chat 12.12.2026), extras din datele widget-ului, text exact; numerotarea este cea a widget-ului. Validat de fondator în mesajul [68]: „Validez regulile de reconciliere REC: 36/36”.

## Regulile REC (36)

REC.001 — Păstrarea tuturor identificatorilor funcționali validați
REC.002 — Păstrarea istoricului versiunilor inventarelor
REC.003 — Interzicerea eliminării silențioase a funcționalităților aprobate
REC.004 — Un singur obiect informațional canonic pentru fiecare entitate
REC.005 — Mai multe cartonașe pot utiliza același obiect ICA
REC.006 — Separarea funcționalităților de implementările tehnice
REC.007 — Reutilizarea componentelor comune între module
REC.008 — Verificarea VAMA pentru fiecare operațiune
REC.009 — Verificarea permisiunilor la nivel de obiect și câmp
REC.010 — Separarea autorității Master–Admin
REC.011 — Separarea accesului administrativ de contextul personal
REC.012 — Interzicerea configurării structurale a businessului de către Admin
REC.013 — Versionarea formulelor economice
REC.014 — Versionarea regulilor operaționale
REC.015 — Versionarea documentelor și procedurilor
REC.016 — Menținerea referințelor istorice la versiunile aplicabile
REC.017 — Reconcilierea tranzacțională a modificărilor interdependente
REC.018 — Prevenirea dublării tranzacțiilor și evenimentelor
REC.019 — Păstrarea auditului original
REC.020 — Corectarea documentată fără alterarea istoricului
REC.021 — Separarea datelor confirmate de estimări
REC.022 — Separarea mediilor DEMO și PRODUCTION
REC.023 — Separarea datelor gospodăriilor
REC.024 — Separarea financiară a companiei de gospodării
REC.025 — Aplicarea globală a ciclului de 60 de zile
REC.026 — Aplicarea globală a aprovizionării integrale per țarc
REC.027 — Includerea depozitului propriu de furaje în investiția inițială
REC.028 — Interzicerea depozitării temporare intermediare a cărnii
REC.029 — Aplicarea globală a regularizării integrale a avansului
REC.030 — Interzicerea depășirii neautorizate a restricțiilor
REC.031 — Limitarea indicatorilor procentuali la 100% unde reprezintă rate de îndeplinire
REC.032 — Verificarea sursei fiecărui indicator
REC.033 — Limitarea contextului asistenților AI prin VAMA
REC.034 — Test de acceptanță asociat fiecărei funcționalități
REC.035 — Migrare incrementală fără pierderea datelor existente
REC.036 — Reconcilierea inventarului cu implementarea reală

## Domeniile funcționale AD01–AD18 (harta din widget)

| Modul | Denumire | Rol | Conține | Legături |
|---|---|---|---|---|
| AD01 | Panoul central | Sinteza întregului business | Hartă centrală; Indicatori consolidați; Acces rapid la module; Alerte generale | AD02–AD18 |
| AD02 | Gospodării | Identitatea și statutul gospodăriei | Profil gospodar; Dosar de înrolare; Apartenență teritorială; Activare și suspendare | AD03, AD04, AD07, AD10, AD13, AD17 |
| AD03 | Personal operațional | Responsabilitățile și repartizarea managerilor | Manageri zonali; Manageri locali; Teritorii; Responsabilități | AD02, AD06, AD11, AD15, AD16 |
| AD04 | Producție | Evidența biologică și capacitatea de producție | Țarcuri; Loturi; Cicluri de 60 de zile; Efective și greutăți; Sacrificare | AD02, AD05, AD06, AD09, AD10, AD11, AD17 |
| AD05 | Comercial | Relația contractuală și operațională cu clientul | Clienți; Precomenzi; Rezervări; Comenzi; Alocarea produselor | AD04, AD06, AD08, AD12, AD13, AD14 |
| AD06 | Financiar | Evidența financiară și reconcilierea tranzacțiilor | Conturi și mandate; Avansuri; Cheltuieli; Plăți; Regularizări; Remunerații | AD02, AD03, AD04, AD05, AD07, AD08, AD09, AD13 |
| AD07 | Investiții | Finanțarea și implementarea investițiilor | Investitori; Proiecte de investiții; Contracte de finanțare; Capital și rambursări | AD02, AD06, AD11, AD13, AD17 |
| AD08 | Logistică | Transportul direct al produselor către clienți | Curieri; Vehicule; Rute; Misiuni; Colete; Transferuri de responsabilitate | AD04, AD05, AD06, AD10, AD12, AD14, AD16 |
| AD09 | Aprovizionare | Resurse, recepții și stocuri | Furnizori; Pui de o zi; Furaje per țarc; Consumabile; Depozite de furaje | AD04, AD06, AD10, AD11, AD17 |
| AD10 | Sanitar-veterinar | Conformitate și constatări autorizate | Controale; Tratamente; Biosecuritate; Restricții; Perioade de așteptare | AD02, AD04, AD08, AD09, AD11, AD12 |
| AD11 | Sarcini | Executarea și confirmarea activităților | Sarcini; Checklisturi; Calendar; Recurență; Automatizări; Dependențe | AD02–AD18 |
| AD12 | Incidente | Cazuri, sesizări și intervenții | Incidente; Reclamații; Măsuri corective; Escaladări; Soluționare | AD03, AD04, AD05, AD08, AD09, AD10, AD11, AD17, AD18 |
| AD13 | Documente | Gestionarea documentelor și versiunilor | Contracte; Documente justificative; Dovezi; Arhivă digitală | AD01–AD18 |
| AD14 | Comunicare și AI | Comunicarea operațională și asistența contextuală | Conversații; Notificări; Șabloane; Asistenți AI; Transfer către operator | AD01–AD18 |
| AD15 | Analiză | Calculul și prezentarea indicatorilor | Statistici; Rapoarte; Comparații; Performanță; Transparență | AD01–AD18 |
| AD16 | Acces și audit | Administrarea accesului operațional autorizat | Utilizatori; Sesiuni; Permisiuni efective; Evenimente de audit | AD01–AD18 |
| AD17 | Infrastructură | Evidența fizică și mentenanța bunurilor | Echipamente; Instalații; Garanții; Inventariere; Reparații | AD02, AD04, AD06, AD07, AD09, AD11, AD12 |
| AD18 | Continuitate | Pregătire integrată și coordonarea blocajelor | Condiții de activare; Riscuri; Dependențe; Continuitate; Pregătirea pilotului | AD01–AD17 |
