# PUII MEI — D05 User Manuals

Versiune 0.1 | 30.11.2026 | Specificație de lucru. Funcțiile live, rutele și controalele trebuie confirmate prin dovezi as-built. Nu constituie autorizare de lansare.

## Profil: Curier
### Înainte de utilizare
Confirmă mediul și identitatea, rolul atribuit și domeniul. În DEMO folosește doar date fictive. În caz de acces lipsă contactează administratorul, nu folosi contul altcuiva.

## M06 Curier — aprobat anticipat prin mandatul explicit al fondatorului
Mobile Remote exclusiv, fără dashboard desktop necesar. Interfață operațională cu butoane mari, navigare simplă și acces numai la livrările atribuite; locație și date client minimizate, acces temporar pe durata sarcinii. Flux direct gospodărie–client, fără centru intermediar. 
### CU01 Astăzi / Home
Carduri trasee și sarcini atribuite, preluări/livrări azi, kg/colete, intervale, alerte, disponibilitate și sincronizare. Acțiuni: începe tură, consultă traseu, deschide sarcină, contactează dispecer/manager, semnalează incident. Fără interacțiuni care distrag atenția în mers.
### CU02 Preluări
Listă gospodării, lot/comenzi, interval, colete și kg planificate, instrucțiuni și verificări aplicabile. Acțiuni: confirmă sosire, verifică identificarea coletelor și cantitățile, consemnează diferențe, atașează dovadă, confirmă preluare numai când verificările necesare sunt îndeplinite. Manager și gospodar confirmă partea lor; trasabilitate fără duplicare.
### CU03 Traseu și navigare
Hartă cu opriri autorizate, secvență, distanțe și durată estimată, status și replanificări. Deschide navigarea, consultă următoarea oprire, semnalează întârzieri, solicită replanificare; optimizarea propusă de logistică/AI, confirmată conform atribuțiilor. Locație transmisă numai în timpul sarcinilor și cu autorizare; fără urmărire permanentă.
### CU04 Livrări
Card comandă cu adresă și contact strict necesare, interval, colete, kg, eventual sold conform mandatului. Acțiuni: confirmă sosire, verifică predare, înregistrează kg acceptate, dovadă și status, semnalează refuz/lipsuri. Confirmarea cantității efectiv livrate declanșează calculul decontării, nu plata neaprobată; livrările parțiale și corecțiile auditate, fără dublă înregistrare. Încasări numai dacă autorizate contractual, cu dovadă; fără modificare prețuri.
### CU05 Incidente și conformitate
Formular rapid de întârziere, imposibilitate predare, diferență cantitate, deteriorare, condiții transport/lanț frigorific neconforme sau alte incidente; fotografie doar dacă justificată, dată, locație, responsabil și status. Escaladează către manager/dispecer/specialist; nu eliberează restricții de calitate sau ia decizii sanitar-veterinare neautorizate.
### CU06 Financiar și istoric
Kg efectiv livrate, livrări confirmate, tarif contractual lei/kg (valoare de stabilit), remunerație estimată/calculată/plătită, diferențe, perioade și documente proprii. Consultă detalii, solicită reconciliere, descarcă raport; fără date financiare ale altor participanți.
### CU07 Profil și setări
Date proprii, vehicul și capacitate/documente, disponibilitate, preferințe notificări, sincronizare, suport și interogare VAMA autorizată. Actualizări supuse verificării unde necesar. Offline doar dacă testat și aprobat; stare vizibilă și prevenire confirmări duplicate. Accesul la livrări revocat după finalizare conform politicii.


### Încheiere și suport
Verifică starea salvării, raportează diferențele cu ID și dată (fără secrete), deconectează la terminare pe dispozitive comune. Capturi as-built, rute și procedură de recuperare: restante.


### Triple QR (as-built, 30.11.2026)
La ridicare scanezi QR-ul „Curier” și faci fotografiile. Dacă gospodarul nu a confirmat predarea (QR „Gospodar”),
ridicarea merge mai departe, dar rămâne o excepție în jurnalul turei, verificată de admin.

## Actualizare CP-GC01 — 08.12.2026
GPS la preluare și fiecare predare, plus interogare autorizată la cerere numai în traseu activ; status actual/vechi/indisponibil. Web suspendat poate eșua; nu marca poziții vechi live.

[Manual operațional țintă](../D03_Operational_Manual/CP-GC01-MANUAL.md). Nu presupune că funcțiile sunt deja live.

### Cererea de poziție (09.12.2026)
Poziția telefonului se salvează la ridicarea coletelor și la fiecare predare. Dacă administratorul o cere în timpul turei,
pagina turei arată „Administratorul cere poziția ta acum”: apeși „Trimite poziția acum” (o singură dată, doar pentru
tura aceasta) sau „Nu pot trimite poziția”. Telefonul nu e urmărit în fundal.

## Actualizare CP-GC08 — 09.12.2026
Curier browser/PIN, trei QR scoped, foto obligatorie ridicare și client recepție; GPS/temperatură la ridicare și fiecare stop; GPS punctual la cerere pe cursă activă.
[Baseline integral](../../architecture/CHECKPOINT-G01-G09-C01-C08-2026-12-09.md) · [Manual](../D03_Operational_Manual/CP-GC08-MANUAL.md) · [Mandat Claude](../../architecture/CLAUDE-MANDAT-G01-G09-C01-C08-2026-12-09.md). Aprobarea funcțională nu este dovadă de implementare/testare/lansare. Fără merge sau deploy.

### Dovezi la fiecare oprire (09.12.2026)
La ridicare și la fiecare predare: fotografiile, temperatura și poziția GPS sunt obligatorii; ora se salvează automat.
Dacă telefonul nu dă poziția, deschide „Telefonul nu dă poziția GPS?” și scrie de ce. Oprirea se înregistrează ca
excepție și adminul e anunțat; fără motiv, oprirea nu se salvează. Dacă temperatura la predare e în afara 0–4 °C,
coletul NU se predă: se deschide un incident și aștepți decizia adminului (mesajul apare și pe pagina coletului).
Excepția GPS la predare se verifică la recepție: dacă nici telefonul clientului nu dă locația și clientul explică de ce,
excepția e confirmată. Dacă telefonul clientului trimite locația, excepția nu e susținută și adminul e anunțat.

### Nu se poate preda (09.12.2026)
Pe pagina coletului, „Nu se poate preda?” deschide formularul de incident. Alegi ce s-a întâmplat: client absent,
refuz, colet lipsă sau colet deteriorat. Scrii o descriere, faci o fotografie (ușa, locul sau coletul) și se salvează
poziția GPS (sau motivul pentru care lipsește). Adminul e anunțat imediat. Coletul nu se predă până la decizia lui:
„Reîncearcă predarea” sau „Retrage coletul”. Păstrează coletul la rece până atunci.
