# 41 Sito

Il sito pubblico di Scarparo Renzo srl, `scarparorenzo.it`. È fatto solo di pagine statiche, è pubblicato gratis su GitHub Pages e Claude lo modifica da qui.

## Cosa c'è
- `docs/`: tutto quello che va online, che GitHub Pages pubblica così com'è. Dal 30/12/2026 c'è il sito nuovo.
  - `index.html` (home), `caldaia/`, `manutenzione-caldaia/`, `climatizzatori/`, `elettrodomestici/`, `riparazione-elettrodomestici/`, `chi-siamo/`, `storia/`, `zone-coperte/`, `contatti/`, `privacy/`: una cartella per pagina, con `pagina.css`, `pagina.js` e `img/` se servono solo a lei.
  - `base/`: quello che serve a tutte le pagine. `stile.css` (stile comune), `base.js` (menu, barra del telefono, orari), `orari.js` (**orari e giorni speciali: si cambiano qui**), `modulo.js`, `cerca.js` e `comuni.js` (moduli WhatsApp e ricerca del comune), `home.css` e `home.js`, `mappa.svg`, `font/`, `img/`. Il sito non riceve e non salva niente.
  - `qr/index.html`: la pagina `scarparorenzo.it/qr`, dove porta il QR dell'adesivo sulle caldaie. **L'indirizzo `/qr` non va mai cambiato**, perché va stampato sugli adesivi; i link dentro la pagina si possono cambiare quando serve. È approvata a parte: usa `qr.css`, `avviso.js` e la cartella `img/`.
  - `avviso.js`: avviso di chiusura in cima a `/qr/` (righe `AVVISI`). Le chiusure vanno scritte qui e in `base/orari.js`.
  - `climatizzazione/index.html`: solo un rimando a `/climatizzatori/`, per i vecchi link.
  - `statistiche.js`: statistiche Umami e banner dei cookie in forma standard (X, Rifiuta, Accetta, cookie policy): il sito si collega a Umami solo dopo "Accetta". La scelta vale 6 mesi e si cambia da "Preferenze cookie" nel piede. Chi tocca questo file ricontrolla anche la pagina privacy.
  - `google34a9796aef7f2361.html` e `openai-business-profile-….html`: provano a Google Search Console e a ChatGPT Business Hub che il sito è nostro. Non si cancellano.
  - `robots.txt` e `sitemap.xml`: dicono a Google quali pagine ci sono. `404.html`: la pagina per un indirizzo sbagliato.
  - `img/`: icone e anteprima per i link condivisi (`anteprima.jpg`, 1200x630, logo al centro perché WhatsApp in piccolo ritaglia il quadrato centrale; `condivisione.png` è quella vecchia). `CNAME`: il dominio, da non toccare.
- `strumenti/` (solo in locale):
  - `componi.py`: scrive testata, menu, piede, titoli, descrizioni e dati strutturati di tutte le pagine. A mano si scrive solo dentro `<main>`. Se cambia un `.css` o un `.js` si alza `V` e si rilancia.
  - `genera-zone.py`: rifà mappe, elenchi e `comuni.js` quando cambia il CSV in `20 Scarparo/25 Google maps/Zone coperte/`; poi si lancia `componi.py`.
  - `controlli.mjs`, `statistiche.mjs`, `scatta.mjs`: prove prima di pubblicare (link, telefono, accessibilità, cookie, moduli) e schermate.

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
