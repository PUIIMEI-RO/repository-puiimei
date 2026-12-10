# ADR-026 – C07: notificări (pasul 1)

Data: 10.12.2026 · Stare: propus (PR) · Cod: `src/lib/notify.ts`, `src/server/notify.ts`
Turnul ICA v6: tabelele `control.notify_prefs` și `control.notify_log` (aditive).

## Decizie
- **Eveniment canonic.** Fiecare notificare către client are un tip din catalog (`CATALOG`), cu:
  - categorie: siguranță alimentară, securitate, producție, mortalitate, financiar, livrare, reclamații, loturi viitoare;
  - importanță: importantă sau informativă;
  - natură: esențială sau comercială;
  - dacă cere o acțiune și dacă e critică.
  Pașii comenzii (`notifyOrderEvent`) trec toți prin dispecerul C07.
- **Rutarea:**
  - importantele pleacă imediat, în aplicație (dacă există cont), pe e-mail și pe SMS (dacă e telefon și SMS-ul nu e oprit);
  - informativele apar în aplicație și intră în rezumatul săptămânal pe e-mail, fără e-mail imediat;
  - SMS doar pentru importante;
  - e-mailul pentru esențiale nu se poate opri.
- **Comerciale (preanunț / deschiderea precomenzilor):**
  - pleacă doar cu opt-in și acord pe versiunea curentă (`C07-COM-2026-12-v1`);
  - acordul se verifică la expediere, deci o retragere oprește imediat trimiterea;
  - istoricul acordului rămâne, cu data retragerii;
  - mesajul spune explicit că nu s-a făcut nicio comandă sau rezervare.
- **Deduplicare:**
  - cheie pe eveniment / destinatar / canal / șablon;
  - același eveniment pentru același destinatar nu pleacă de două ori (dublu clic, reîncercare);
  - anunțurile de sezon pleacă o singură dată pe sezon.
- **Livrarea** se face pe infrastructura existentă:
  - outbox-ul (C2) pentru e-mail și SMS, cu reîncercări limitate, stare „dead” și retrimitere din Admin;
  - cutia din aplicație (UI06) pentru citit / necitit.
- **Evidența** (`notify-log`) ține starea pe fiecare canal, cu id-ul din outbox. „Expediat” nu înseamnă „citit”: cele
  două se arată separat, clientului și Adminului. Evidența nu conține adrese de e-mail sau telefoane: destinatarul e
  contul (`u:<id>`) sau o amprentă a adresei (`e:<sha256>`).
- **Mesajele externe** sunt minimaliste: subiect, o frază și linkul la pagina comenzii (care cere PIN / cont, VAMA).
  O gardă (`externalSafe`) refuză orice text cu IBAN sau coordonate.
- **Șabloanele** sunt în română și engleză; limba se alege din preferințe.

## Ce rămâne nedecis (nu se setează fără decizie, mandat CP-GC08)
- Ziua și ora rezumatului săptămânal: jobul `/api/cron/rezumat-clienti` NU e programat. Adminul îl poate rula manual
  din „Comunicări” și nu trimite de două ori.
- Pragul de escaladare a mesajelor critice necitite: `criticalUnreadHours = null`, deci fără escaladare automată.
- Momentul preanunțului: îl declanșează Adminul, manual, cu confirmarea sezonului.
- Temeiurile juridice pentru canalele esențiale și textul acordului comercial: de validat juridic.
- Notificările push (VAPID) nu sunt încă conectate.

## Consecințe
- Alocarea, plata, livrarea, contractul și sesizările ajung la client la fel ca înainte. În plus:
  - au evidență;
  - au deduplicare;
  - SMS-ul se trimite după preferințe;
  - „avansul primit” devine informativ (aplicație + rezumat).
- Migrare aditivă (turn v6); nimic existent nu se modifică.
