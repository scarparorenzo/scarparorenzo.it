// Comune a tutte le pagine: menu del telefono, barra del telefono e tabella degli orari.
(() => {
  const $ = (s, d = document) => d.querySelector(s);

  const t = $('.testata'), b = t && $('.menu-b', t);
  if (b) {
    const menu = si => { t.classList.toggle('menu-aperto', si); b.setAttribute('aria-expanded', si); b.textContent = si ? 'Chiudi' : 'Menu'; };
    b.onclick = () => menu(b.getAttribute('aria-expanded') !== 'true');
    document.addEventListener('click', e => { if (!t.contains(e.target)) menu(false); });
    t.addEventListener('focusout', e => { if (e.relatedTarget && !t.contains(e.relatedTarget)) menu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && t.classList.contains('menu-aperto')) { menu(false); b.focus(); } });
    matchMedia('(min-width:1100px)').addEventListener('change', () => menu(false));
  }

  // Barra del telefono: c'è quando i tasti dell'apertura sono usciti dallo schermo; via mentre si scrive e quando si vede il piede
  const barra = $('.barra'), sopra = $('.apertura .azioni'), piede = $('.piede');
  if (barra && 'IntersectionObserver' in window) {
    const vede = { sopra: true, piede: false };
    const scrive = () => { const e = document.activeElement; return !!e && e.matches('textarea,select,input:not([type=radio],[type=checkbox],[type=button],[type=submit])'); };
    const agg = () => { if (!barra.contains(document.activeElement)) barra.classList.toggle('su', !vede.sopra && !vede.piede && !scrive()); };
    const o = new IntersectionObserver(v => { v.forEach(x => { vede[x.target === piede ? 'piede' : 'sopra'] = x.isIntersecting; }); agg(); });
    o.observe(sopra); o.observe(piede);
    document.addEventListener('focusin', agg); document.addEventListener('focusout', () => setTimeout(agg));
  } else if (barra) barra.classList.add('su');

  // Orari: la settimana in corso, ora di Roma. Per provare un altro giorno: ?data=2027-01-05
  const O = window.ORARI, tabelle = document.querySelectorAll('table.orari');
  if (!O || !tabelle.length) return;
  const GIORNI = Object.keys(O.normale), MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(' ');
  const finta = new URLSearchParams(location.search).get('data');
  const oggi = () => /^\d{4}-\d\d-\d\d$/.test(finta || '') ? finta : new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const piu = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const giorno = iso => {
    const d = new Date(iso + 'T12:00:00Z'), i = (d.getUTCDay() + 6) % 7, nome = GIORNI[i], s = O.speciali[iso];
    const o = s || O.normale[nome];
    return { iso, i, nome, num: d.getUTCDate(), mese: MESI[d.getUTCMonth()], ore: o, cambia: !!s && s.join() !== O.normale[nome].join() };
  };
  const maiu = s => s[0].toUpperCase() + s.slice(1);
  const cella = h => h ? `<td>${h}</td>` : '<td class="no">chiuso</td>';
  const primo = n => n === 1 ? '1º' : n;

  // "Giovedì 31 dicembre 8-12. Venerdì 1º e sabato 2 gennaio chiuso."
  function frase(da) {
    const g = Array.from({ length: 8 }, (_, n) => giorno(piu(da, n))).filter(x => x.cambia), gruppi = [];
    g.forEach(x => {
      const u = gruppi[gruppi.length - 1];
      if (u && u[0].ore.join() === x.ore.join() && piu(u[u.length - 1].iso, 1) === x.iso) u.push(x); else gruppi.push([x]);
    });
    return gruppi.map(u => {
      const nomi = u.map((x, i) => `${x.nome} ${primo(x.num)}${u[i + 1] && u[i + 1].mese === x.mese ? '' : ' ' + x.mese}`);
      const quando = u.length > 1 ? nomi.slice(0, -1).join(', ') + ' e ' + nomi[nomi.length - 1] : nomi[0], ore = u[0].ore.filter(Boolean);
      return maiu(quando) + (ore.length ? (ore.length === 1 ? ' solo ' : ' ') + ore.join(' e ') : ' chiuso') + '.';
    });
  }
  let scritto = '';
  function scrivi() {
    const d = oggi(); if (d === scritto) return; scritto = d;
    const lunedi = piu(d, -giorno(d).i), sett = GIORNI.map((_, n) => giorno(piu(lunedi, n))), f = frase(d);
    tabelle.forEach(tab => {
      $('tbody', tab).innerHTML = sett.map(g => {
        const cl = [g.iso === d && 'oggi', g.cambia && 'cambia'].filter(Boolean).join(' ');
        return `<tr${cl ? ` class="${cl}"` : ''}${g.iso === d ? ' aria-current="date"' : ''}><th scope="row">${maiu(g.nome)} ${primo(g.num)}<span class="mese"> ${g.mese}</span>${g.iso === d ? '<small>Oggi</small>' : ''}</th>${cella(g.ore[0])}${cella(g.ore[1])}</tr>`;
      }).join('');
      const a = tab.parentNode.querySelector('.avviso-orari');
      if (a) { a.innerHTML = f.map(x => `<span>${x}</span>`).join(' '); a.hidden = !f.length; }
    });
  }
  scrivi();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) scrivi(); }); // pagina lasciata aperta fino al giorno dopo
})();
