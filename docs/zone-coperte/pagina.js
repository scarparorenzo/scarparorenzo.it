// Zone coperte: risposta per comune, mappa che si avvicina e furgone che ci va.
(() => {
  const { tipo, tutti, trova, RISPOSTE, wa, conta } = CERCA, $ = i => document.getElementById(i);
  const cerca = $('cerca-comune'), campo = $('comune'), esito = $('esito'), svg = $('mappa'), intera = $('mappa-intera'), viaggio = $('viaggio');
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  const base = svg.dataset.vista.split(' ').map(Number), CASA = [453, 506];
  const crea = (tag, testo, classe) => { const e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; };
  const scritta = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  scritta.setAttribute('class', 'scelta'); scritta.setAttribute('aria-hidden', 'true'); svg.insertBefore(scritta, viaggio);

  /* ---------- inquadratura e furgone si muovono insieme */
  let ora = { v: base, p: CASA, verso: 1 }, giro = 0;
  const disegna = () => {
    const z = ora.v[2] / base[2];
    svg.setAttribute('viewBox', ora.v.map(x => x.toFixed(1)).join(' ')); svg.style.setProperty('--z', z);
    viaggio.setAttribute('transform', `translate(${ora.p.map(x => x.toFixed(1)).join(' ')}) scale(${(z * ora.verso).toFixed(3)} ${z.toFixed(3)})`);
  };
  function muovi(v, p) {
    cancelAnimationFrame(giro);
    const da = ora, strada = Math.hypot(p[0] - da.p[0], p[1] - da.p[1]), verso = p[0] < da.p[0] - 2 ? -1 : p[0] > da.p[0] + 2 ? 1 : da.verso;
    const T = 700 + Math.min(900, strada * 3), t0 = performance.now(), mix = (x, y, k) => x.map((n, i) => n + (y[i] - n) * k);
    if (calmo.matches) { ora = { v, p, verso }; return disegna(); }
    const passo = t => {
      const k = Math.max(0, Math.min(1, (t - t0) / T)), m = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      ora = { v: mix(da.v, v, m), p: mix(da.p, p, m), verso }; disegna();
      if (k < 1) giro = requestAnimationFrame(passo);
    };
    giro = requestAnimationFrame(passo);
  }
  const nomi = [...svg.querySelectorAll('text:not(.scelta)')];
  function evidenzia(nome) {
    svg.querySelectorAll('.vista').forEach(p => p.classList.remove('vista')); scritta.textContent = '';
    const p = nome && [...svg.querySelectorAll('path')].find(x => x.dataset.n === nome);
    let v = base, meta = CASA;
    if (p) {
      p.classList.add('vista'); p.parentNode.append(p);
      const b = p.getBBox(), l = Math.max(base[2] * .42, b.width * 1.8), h = l * base[3] / base[2], cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      const dentro = (x, da, a) => Math.min(Math.max(x, da), a);
      v = [dentro(cx - l / 2, base[0], base[0] + base[2] - l), dentro(cy - h / 2, base[1], base[1] + base[3] - h), l, h];
      const z = l / base[2], qui = tipo[nome] !== 'n';
      scritta.textContent = nome; scritta.classList.toggle('chiara', tipo[nome] === 'e');
      // nome e furgone uno sopra l'altro, dentro l'inquadratura anche se il comune è sul bordo
      const mezza = scritta.getComputedTextLength() * (qui || 1) / 2 * (z / (+svg.style.getPropertyValue('--z') || 1)) + 8;
      scritta.setAttribute('x', dentro(cx, v[0] + mezza, v[0] + l - mezza)); scritta.setAttribute('y', qui ? cy - 6 * z : cy + 10 * z);
      if (qui) meta = [dentro(cx, v[0] + 62 * z, v[0] + l - 62 * z), cy + 36 * z];
    }
    const m = v[2] * .11, k = v[3] * .04; // i nomi tagliati dal bordo, o sotto quello scelto, non si mostrano
    nomi.forEach(t => {
      const x = +t.getAttribute('x'), y = +t.getAttribute('y'), tagliato = x < v[0] + m || x > v[0] + v[2] - m || y < v[1] + k || y > v[1] + v[3] - k;
      const sotto = p && Math.abs(y - scritta.getAttribute('y')) < v[3] * .13 && Math.abs(x - scritta.getAttribute('x')) < v[2] * .36;
      t.style.display = p && (tagliato || sotto) ? 'none' : '';
    });
    intera.hidden = !p; muovi(v, meta);
  }

  /* ---------- risposta */
  function mostra(nome) {
    const t = tipo[nome], [titolo, testo] = RISPOSTE[t](nome);
    esito.replaceChildren(crea('h2', titolo), crea('p', testo)); esito.hidden = false;
    if (t !== 'n') {
      const d = crea('div', '', 'azioni'), tel = crea('a', '', 'tasto pieno'), w = crea('a', '', 'tasto');
      tel.href = 'tel:+39038171400'; tel.append(crea('span', 'Telefono'), ' 0381\u00a071400');
      w.href = wa(`Buongiorno, scrivo da ${nome}. `); w.append(crea('span', 'WhatsApp'), ' 320\u00a0837\u00a09401');
      d.append(tel, w); esito.append(d);
    }
    evidenzia(nome); campo.scrollLeft = 0; // un nome lungo si legge dall'inizio
  }
  let ultimo = ''; // lo stesso comune scritto e poi confermato con Invio si conta una volta sola
  const contaComune = (comune, zona) => { if (comune !== ultimo) conta('Comune cercato', { comune, zona }); ultimo = comune; };
  function chiedi(testo) {
    const r = trova(testo);
    if (r.nome) { campo.value = r.nome; mostra(r.nome); return contaComune(r.nome, { e: 'tutto', c: 'solo caldaie', n: 'no' }[tipo[r.nome]]); }
    evidenzia(null); esito.hidden = false;
    if (r.simili.length) {
      const d = crea('div', '', 'simili');
      r.simili.forEach(n => { const b = crea('button', n); b.type = 'button'; b.onclick = () => { chiedi(n); esito.tabIndex = -1; esito.focus({ preventScroll: true }); }; d.append(b); });
      return esito.replaceChildren(crea('h2', 'Forse cercavate'), d);
    }
    const tel = crea('a', '', 'tasto pieno'), d = crea('div', '', 'azioni'); tel.href = 'tel:+39038171400'; tel.append(crea('span', 'Telefono'), ' 0381\u00a071400'); d.append(tel);
    esito.replaceChildren(crea('h2', 'Questo comune non è nel nostro elenco'), crea('p', 'Ricontrollate com’è scritto. Se abitate in una frazione, mettete il nome del comune.'), d);
    contaComune('non in elenco', 'no');
  }
  cerca.addEventListener('submit', e => { e.preventDefault(); if (!campo.value.trim()) return campo.focus(); chiedi(campo.value); if (matchMedia('(pointer:coarse)').matches) campo.blur(); });
  campo.addEventListener('input', () => { if (tutti.includes(campo.value)) chiedi(campo.value); });
  svg.addEventListener('click', e => {
    const n = e.target.dataset && e.target.dataset.n; if (!n) return;
    chiedi(n);
    const r = esito.getBoundingClientRect(); // sul telefono la risposta è sopra la mappa
    if (r.top < 0 || r.bottom > innerHeight) esito.scrollIntoView({ block: 'center', behavior: calmo.matches ? 'auto' : 'smooth' });
  });
  intera.addEventListener('click', () => { evidenzia(null); campo.focus({ preventScroll: true }); });
  // Il comune può arrivare da un'altra pagina dopo il #: resta sul dispositivo e non passa dal server
  const arrivo = () => {
    const m = /^#comune=(.+)/.exec(location.hash); if (!m) return;
    try { const n = decodeURIComponent(m[1]).slice(0, 60); campo.value = n; chiedi(n); } catch (e) { /* indirizzo scritto male */ }
  };
  addEventListener('hashchange', arrivo); arrivo();
})();
