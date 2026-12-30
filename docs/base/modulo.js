// I moduli WhatsApp di tutto il sito. Preparano solo il testo: si apre WhatsApp e lo invia il cliente. Niente viene salvato o spedito da qui.
// <form class="modulo solo-js" data-chiede="Frase dopo il saluto." data-settore="caldaie">
//   campi: nome, comune, poi gli altri nell'ordine della pagina. data-riga="…" è l'etichetta nel messaggio; un tasto tondo può avere data-frase, che vale da sola
//   [data-serve] = da compilare per forza; .errore = dove si dice; .esito-comune = dove si risponde sul comune
(() => {
  const { tipo, trova, RISPOSTE, wa, conta } = CERCA;
  document.querySelectorAll('form.modulo').forEach(f => {
    const c = f.elements.comune, esito = f.querySelector('.esito-comune'), serve = f.querySelector('[data-serve]'), errore = f.querySelector('.errore');

    // { nome: 'Buongiorno, sono Anna. Vorrei…', comune: 'Comune: Mortara', … } nell'ordine del messaggio
    f.righe = () => {
      const n = f.elements.nome.value.trim().replace(/\.+$/, ''), r = { nome: `Buongiorno${n && ', sono ' + n}.${f.dataset.chiede ? ' ' + f.dataset.chiede : ''}` };
      [...f.elements].forEach(x => {
        const v = x.name && x.name !== 'nome' && (x.type !== 'radio' || x.checked) ? x.value.trim() : '';
        if (v) r[x.name] = x.dataset.frase || x.dataset.riga + ': ' + v;
      });
      return r;
    };

    // comune: riconosciuto, somigliante o sconosciuto
    function rispondi() {
      const v = c.value.trim(), r = trova(v), settore = f.dataset.settore || '';
      esito.replaceChildren();
      if (!v) return;
      if (r.nome) {
        c.value = r.nome;
        const t = tipo[r.nome], [titolo, resto] = RISPOSTE[t](r.nome);
        esito.textContent = titolo + '.' + (t === 'n' || (t === 'c' && settore !== 'caldaie') ? ' ' + resto : '');
      } else if (r.simili.length) {
        const d = document.createElement('span'); d.className = 'simili';
        r.simili.forEach(n => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = n;
          b.onclick = () => { c.value = n; rispondi(); c.focus(); f.dispatchEvent(new Event('change')); };
          d.append(b);
        });
        esito.append('Forse cercavate', d);
      } else esito.textContent = 'Non troviamo questo comune. Scriveteci lo stesso, vi rispondiamo.';
    }
    f.rispondi = rispondi;
    c.addEventListener('change', rispondi);

    const sbaglio = t => { errore.textContent = t; if (t) serve.setAttribute('aria-invalid', 'true'); else serve.removeAttribute('aria-invalid'); };
    if (serve) serve.addEventListener('input', () => { if (serve.value.trim()) sbaglio(''); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (serve && !serve.value.trim()) { sbaglio('Scrivete qui cosa succede, anche in due parole.'); return serve.focus(); }
      conta('WhatsApp', { da: 'modulo' });
      location.href = wa(Object.values(f.righe()).join('\n'));
    });
    addEventListener('pageshow', rispondi); // tornando indietro il browser può riempire i campi da solo
  });
})();
