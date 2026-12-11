# Decizie globală — CP-PROD-APR-20261211 (fondator)

Prevalează asupra specificațiilor anterioare, inclusiv ADR-015 și CP-GC08. Validare funcțională, nu autorizare veterinară sau juridică.

- GL-PROD-001: ciclu biologic planificat 60 zile, nu 70. Zilele 1–21 interior; zilele 22–60 exterior vara sau interior cu spațiu mărit iarna. Sacrificarea, livrarea și repausul sanitar sunt distincte; sacrificarea nu este autorizată automat la ziua 60. Rotația rămâne 14 poziții în circuit închis, calculată după faza de interior și mutările confirmate, nu cinci rotații obligatorii.
- GL-APR-001: aprovizionare integrală cu furaje per țarc pentru toate cele 60 zile, cantitatea exactă calculată din efectivul inițial real/confirmat și schema versionată pe faze. Fără rezervă procentuală implicită sau reaprovizionare periodică standard. Excepții documentate. Recepție și alocare distincte per țarc, cântărire consum și pierderi separat; trasabilitate lot furaj → țarc → lot pui. Spațiul de depozitare din gospodărie este obligatoriu în investiția inițială și verificarea activării, dimensionat pentru necesarul integral simultan. Poate fi comun fizic, cu alocare distinctă. Nu inventa cantități kg/pui: schema 60 zile trebuie calibrată de Master și validată competent.
- GL-LOG-001: pui după sacrificare exclusiv gospodărie → curier frigorific → client, fără depozit sau procesare intermediară. Depozitele temporare contractate sunt numai pentru furaje, înainte de livrarea integrală în gospodărie. Transport direct sau grupat de furaje permis; fără depozitare a puilor.

## Reconciliere
AD01 harta diferențiază depozite furaje; AD02/ML02/ML03 verifică spațiul; AD04/G05/C03 timeline 60 și aprovizionare integrală; AD05/C02/C05 termene; AD06 costuri fără dublare; AD07 CAPEX spațiu furaje; AD08 elimină AD08.069–096, .265–288 și toate proiecțiile de depozitare produse (inclusiv costuri, rute, temperatură la depozit și rapoarte); AD09 gestionează exclusiv depozitele de furaje și necesarul 60 zile per țarc. Păstrează ID-urile istorice, marchează retrase/înlocuite, nu renumerota. Admin operează; Master configurează. VAMA server-side, audit append-only.

## Implementare și acceptanță
- Politica implicită 60 zile centralizată, versiune nouă; nu modifica retroactiv loturi/contracte active sau date istorice de 70 zile. Inventariază loturile neîncepute cu durata veche și propune migrare explicită, cu acord și audit.
- Teste: ziua 60/61, faza 21/22, circuit 14→1, lot vechi versionat, countdown fără >100%, simulare, termene, site RO/EN.
- Model de necesar per țarc + fază, cantitate = efectiv confirmat × necesar aprobat per pui/fază. Recepția integrală și spațiul verificat sunt gărzi ale pornirii; excepțiile se escaladează, nu se ignoră. Stocuri per gospodărie/țarc/fază și trasabilitate, fără dublare contabilă. Blocare rute cu depozit pentru pui, inclusiv API și misiuni; depozite furaje în AD09.
- Nu ajusta automat cifre istorice (furaje până la ziua 65, cicluri istorice 70), prețuri, greutăți, randamente sau contracte. Recalculează scenarii noi distinct, folosind parametri confirmați.
- Rămân de verificat implementarea completă, migrarea datelor, testele integrate și publicarea; nu face deploy sau migrare producție automat.
