# 27 Sito

Il sito pubblico di Scarparo Renzo srl, `scarparorenzo.it`. È fatto solo di pagine statiche, è pubblicato gratis su GitHub Pages e Claude lo modifica da qui.

## Cosa c'è
- `docs/`: tutto quello che va online, che GitHub Pages pubblica così com'è.
  - `index.html`: la pagina iniziale (provvisoria).
  - `caldaia/index.html`: la pagina `scarparorenzo.it/caldaia`, dove porta il QR dell'adesivo sulle caldaie. **L'indirizzo non va mai cambiato**, perché è stampato sugli adesivi.
  - `stile.css`: lo stile comune, con i colori del design system Scarparo.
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
4. **Nessun cookie e nessun servizio esterno caricato nella pagina**: niente Google Fonts, né mappe o video incorporati. Così non serve il banner dei cookie. L'unica eccezione prevista sono le statistiche Cloudflare Web Analytics, che non usano cookie.
5. Per numeri, orari e indirizzo la fonte è la memoria azienda. Se cambiano lì, vanno cambiati anche qui.
