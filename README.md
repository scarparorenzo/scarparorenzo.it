# 41 Sito

Il sito pubblico di Scarparo Renzo srl, `scarparorenzo.it`. È fatto solo di pagine statiche, è pubblicato gratis su GitHub Pages e Claude lo modifica da qui.

## Cosa c'è
- `docs/`: tutto quello che va online, che GitHub Pages pubblica così com'è.
  - `index.html`: la pagina iniziale (vetrina dell'azienda).
  - `qr/index.html`: la pagina `scarparorenzo.it/qr`, dove porta il QR dell'adesivo sulle caldaie: un elenco di link (chiamata, WhatsApp, manutenzione, cosa fare, mail, come arrivare). **L'indirizzo `/qr` non va mai cambiato**, perché va stampato sugli adesivi; i link dentro la pagina si possono cambiare quando serve.
  - `caldaia/index.html`: la pagina `scarparorenzo.it/caldaia` sull'assistenza caldaie, sezione a sé: la climatizzazione è un'altra cosa e segue altre zone (Giacomo, 29/12/2026) (cosa fare se è ferma, manutenzione).
  - `climatizzazione/`, `elettrodomestici/`, `storia/`, `contatti/`: le pagine del menu (dal 03/12/2026 il sito è a più pagine). Dal 29/12/2026 hanno foto vere, copie ridotte in `img/` con le targhe sfocate.
  - `avviso.js`: avviso di chiusura in cima a ogni pagina (si cambiano solo le righe `AVVISI`: dal, al, testo). Si carica prima della testata, non va spostato in fondo.
  - `manutenzione-caldaia/`, `climatizzatori/`, `riparazione-elettrodomestici/`: una pagina per servizio (dal 29/12/2026), con un modulo che prepara il messaggio WhatsApp. Il sito non riceve e non salva niente.
  - `zone-coperte/`: ricerca del comune e mappa. Mappa, elenchi e `comuni.js` si rigenerano con `python strumenti/genera-zone.py` quando cambia il CSV in `20 Scarparo/25 Google maps/Zone coperte/`: non si correggono a mano.
  - `zone.js`: la ricerca del comune e i moduli WhatsApp.
  - `statistiche.js`: statistiche Umami e banner dei cookie in forma standard (X, Rifiuta, Accetta, cookie policy): il sito si collega a Umami solo dopo "Accetta". La scelta vale 6 mesi e si cambia da "Preferenze cookie" nel piede. Chi tocca questo file ricontrolla anche la pagina privacy.
  - `google34a9796aef7f2361.html`: prova a Google Search Console che il sito è nostro. Non si cancella.
  - `openai-business-profile-….html`: prova a ChatGPT Business Hub che il sito è nostro (dal 29/12/2026). Non si cancella.
  - `sito.js`: apre e chiude il menu sul telefono.
  - `privacy/index.html`: l'informativa privacy del sito (da far controllare a chi segue la privacy dell'azienda).
  - `robots.txt` e `sitemap.xml`: dicono a Google quali pagine ci sono.
  - `img/condivisione.png`: l'anteprima che compare quando il link viene condiviso (WhatsApp, Facebook).
  - `sito.css`: lo stile del sito, con i colori del design system Scarparo. `qr.css`: quello della pagina `/qr/`, separato perché la pagina è approvata così.
  - `img/`: i loghi ridotti per il web.
  - `404.html`: la pagina che si vede per un indirizzo sbagliato.
  - `CNAME`: il dominio, da non toccare.

## Dove sta
- Progetto GitHub: `scarparorenzo/scarparorenzo.it` (pubblico, organizzazione aziendale `scarparorenzo` dal 03/12/2026), branch `main`, pubblicato da `/docs`.
- Il DNS del dominio è su Register.it. I record del sito sono A `@` verso i 4 IP di GitHub Pages (185.199.108-111.153) e CNAME `www` verso `scarparorenzo.github.io`. I record della posta (MX, TXT/SPF) **non si toccano**.
- Fino al 03/12/2026 il dominio puntava a un vecchio sito Wix non più attivo (risposta 404).

## Regole
1. **Il progetto è pubblico.** Qui vanno solo cose da sito: niente dati dei clienti, niente documenti interni, password o chiavi.
2. **Ogni modifica si guarda in anteprima prima di pubblicarla.** Nel browser integrato si avvia il server `sito` di `.claude/launch.json`.
3. **Si pubblica solo con l'ok di Giacomo**: `git add`, `git commit`, `git push` sul branch `main`. Dopo circa un minuto la modifica è online.
4. **Nessun cookie e nessun servizio esterno caricato nella pagina**: niente Google Fonts, né mappe o video incorporati. L'unica eccezione sono le statistiche Umami Cloud (piano gratuito, senza cookie), scelte al posto di Cloudflare Web Analytics perché contano anche i clic su telefono e WhatsApp. Partono solo con il consenso, perché "senza cookie" da solo non basta a escluderlo.
5. Per numeri, orari e indirizzo la fonte è la memoria azienda. Se cambiano lì, vanno cambiati anche qui.
6. **Voto Google in home:** numero e data si aggiornano a mano una volta al mese, insieme. Niente testi delle recensioni copiati e niente stelle.
