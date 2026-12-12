# CP-ADMIN-DESKTOP-20261212 — PUII MEI
Data: 12.12.2026. Baseline funcțional aprobat; implementarea și testele nu sunt confirmate.

## Aprobări
AD01–AD18 integral, fără excluderi; REC 36/36; inventar ICA; proiectare dashboard Admin Desktop aprobată. Se păstrează toate validările anterioare Gospodar, Client, Manager Local și Manager Zonal, cu identificatorii originali și fără reducere funcțională. Următoarea etapă: Admin Mobile.

## Mandat Claude Code
Auditează codul, schema, migrațiile, API-urile, rutele, componentele și autorizarea înaintea modificărilor. Reconciliază fiecare ID AD01–AD18 cu ICA, permisiune, API, entitate DB, UI, test și status (VALIDATED_SPEC, IMPLEMENTED, PARTIAL, MISSING, NON_COMPLIANT, TESTED, BLOCKED). Nu inventa inventare lipsă; recuperează baseline-urile din documentația aprobată. Un buton sau mockup nu dovedește implementarea.

## Arhitectură
Turnul de informații extensibil → ICA reutilizabile → VAMA (autorizare server-side) → Centrala (conexiuni profil–cartonaș–capabilitate) → interfețe. Audit cine/ce/când/unde/entitate. Master configurează și extinde businessul, rolurile, permisiunile și parametrii. Admin gestionează businessul existent fără modificări structurale; diferențiază crearea entităților operaționale de schimbarea structurii.

## Admin Desktop
Integrează toate AD01–AD18: hartă națională până la gospodărie/lot/țarc, legături comenzi–livrări, indicatori bazați pe date reale, countdown, incidente/restricții/neconformități, ICA contextual, asistent AI pe pagini, navigare clară, RO/EN, trasabilitate. Nu folosi configurația de test ca referință; separă datele demonstrative și configurează parametrii prin Master. Nu șterge date fără autorizare.

## Reguli operaționale actualizate
Prevalează CP-PROD-APR-20261211 (PR #185): ciclu standard 60 zile, nu 70; furajele livrate integral per țarc pentru efectivul confirmat și întregul ciclu, consum real urmărit separat; depozitare furaje obligatorie în investiția inițială; depozitele temporare contractate exclusiv pentru furaje; carne direct gospodărie → curier frigorific → client, fără depozit intermediar.
PUII MEI consultanță și administrare, nu intermediar comercial. Rotație 14 poziții, densitate de referință 22 kg/mp, rază internă 80 km în linie dreaptă (validare juridică deschisă), vară/iarnă distinct, jurnal zilnic, consum, cântăriri, mortalitate și incidente pe lot/țarc. Rezerva mortalitate doar componentă temporară avans, nu majorează prețul; deducerea integrală a avansului la regularizare. Costuri/remunerații lei/kg conform Master. Confirmări QR Gospodar, Curier, Client.

## Admin Mobile — următoarea proiectare
Telecomandă operațională, nu desktop micșorat: alerte, sarcini urgente, aprobări, hartă/localizare, verificări teren, fotografii/documente, QR, comunicare, interogare contextuală la cerere a datelor desktop. Reutilizează ICA, VAMA și contracte de date.

## Verificare și livrare
Typecheck, lint, build, teste unitare/E2E, autorizare pozitivă/negativă, integritate, compatibilitate. Raportează existent/implementat/corectat/testat/lipsă/blocaje/următorul pas. Menține sub 10 branch-uri fără ștergere neautorizată. Nu face merge, deploy, migrare sau costuri din acest checkpoint documentar. Reconciliere globală, dashboard Master, simulare end-to-end ulterior. Nu declara implementare completă fără dovezi.
