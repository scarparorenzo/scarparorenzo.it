// Ricerca del comune, mappa di /zone-coperte/ e moduli che preparano il messaggio WhatsApp.
// L'elenco dei comuni sta in comuni.js. I moduli non inviano e non salvano niente: aprono WhatsApp.
// Se le statistiche sono accese, si conta solo il nome del comune cercato, e solo se è nell'elenco.
(function () {
  if (typeof COMUNI === 'undefined') return;
  var WA = 'https://wa.me/393208379401?text=';
  var tipo = {}, tutti = [];
  ['e', 'c', 'n'].forEach(function (t) { COMUNI[t].forEach(function (n) { tipo[n] = t; tutti.push(n); }); });
  // Città grandi vicine, fuori dalla mappa: chi le scrive deve avere una risposta chiara
  ['Milano', 'Pavia', 'Novara', 'Vercelli'].forEach(function (n) { if (!tipo[n]) { tipo[n] = 'n'; tutti.push(n); } });
  tutti.sort(function (a, b) { return a.localeCompare(b, 'it'); });

  function norma(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\bs\.?\s/g, 'san ').replace(/[^a-z0-9]/g, ''); }
  function a(nome) { return (/^a/i.test(nome) ? 'ad ' : 'a ') + nome; }
  function grande(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function lontani(x, y) { // quante lettere cambiano tra due parole
    var r = [], i, j;
    for (j = 0; j <= y.length; j++) r[j] = j;
    for (i = 1; i <= x.length; i++) {
      var su = r[0]; r[0] = i;
      for (j = 1; j <= y.length; j++) {
        var t = r[j];
        r[j] = Math.min(r[j] + 1, r[j - 1] + 1, su + (x[i - 1] === y[j - 1] ? 0 : 1));
        su = t;
      }
    }
    return r[y.length];
  }
  // Restituisce { nome } se è chiaro, altrimenti { simili: [...] }
  function trova(testo) {
    var q = norma(testo.replace(/\((pv|mi)\)\s*$/i, ''));
    if (!q) return { simili: [] };
    var uguale = tutti.filter(function (n) { return norma(n) === q; });
    if (uguale.length) return { nome: uguale[0] };
    if (q.length < 3) return { simili: [] };
    var inizio = tutti.filter(function (n) { return norma(n).indexOf(q) === 0; });
    if (inizio.length === 1) return { nome: inizio[0] };
    var dentro = inizio.length ? inizio : tutti.filter(function (n) { return norma(n).indexOf(q) > 0; });
    if (dentro.length) return { simili: dentro.slice(0, 5) };
    var soglia = q.length > 7 ? 2 : 1;
    return { simili: tutti.filter(function (n) { return lontani(q, norma(n)) <= soglia; }).slice(0, 5) };
  }
  function conta(nome, dati) { if (window.conta) window.conta(nome, dati); }
  function crea(tag, testo, classe) { var e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; }

  document.querySelectorAll('datalist[data-comuni]').forEach(function (d) {
    tutti.forEach(function (n) { if (tipo[n] !== 'n') { var o = document.createElement('option'); o.value = n; d.appendChild(o); } });
  });

  /* ---------- Pagina /zone-coperte/ ---------- */
  var cerca = document.getElementById('cerca-comune');
  var svg = document.getElementById('mappa');
  if (cerca && svg) {
    var campo = cerca.elements.comune, esito = document.getElementById('esito');
    var intera = document.getElementById('mappa-intera');
    var base = svg.getAttribute('data-vista').split(' ').map(Number);
    var scritta = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    scritta.setAttribute('class', 'scelta'); scritta.setAttribute('aria-hidden', 'true');
    svg.appendChild(scritta);

    var inquadra = function (v) {
      svg.setAttribute('viewBox', v.map(Math.round).join(' '));
      svg.style.setProperty('--z', v[2] / base[2]);
      intera.hidden = v[2] === base[2];
      var m = v[2] * 0.11; // i nomi tagliati dal bordo non si mostrano
      svg.querySelectorAll('text:not(.scelta)').forEach(function (t) {
        var x = +t.getAttribute('x'), y = +t.getAttribute('y'), k = v[3] * 0.04;
        t.style.display = v[2] !== base[2] && (x < v[0] + m || x > v[0] + v[2] - m || y < v[1] + k || y > v[1] + v[3] - k) ? 'none' : '';
      });
    };
    var evidenzia = function (nome) {
      svg.querySelectorAll('.vista').forEach(function (p) { p.classList.remove('vista'); });
      scritta.textContent = '';
      var p = nome && Array.prototype.filter.call(svg.querySelectorAll('path'), function (x) { return x.getAttribute('data-n') === nome; })[0];
      if (!p) { inquadra(base); return; }
      p.classList.add('vista'); p.parentNode.appendChild(p);
      var b = p.getBBox(), l = Math.max(base[2] * 0.42, b.width * 1.8), h = l * base[3] / base[2];
      var cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      inquadra([Math.min(Math.max(cx - l / 2, base[0]), base[0] + base[2] - l), Math.min(Math.max(cy - h / 2, base[1]), base[1] + base[3] - h), l, h]);
      svg.querySelectorAll('text:not(.scelta)').forEach(function (t) { if (t.textContent === nome) t.style.display = 'none'; });
      scritta.setAttribute('x', cx); scritta.setAttribute('y', cy); scritta.textContent = nome;
    };
    var pulsanti = function (nome) {
      var p = crea('p', '', 'azioni');
      var w = crea('a', 'Scrivete su WhatsApp', 'tasto tasto--chiaro doppio'); w.href = WA + encodeURIComponent('Buongiorno, scrivo da ' + nome + '. ');
      var t = crea('a', 'Chiamate lo 0381 71400', 'tasto doppio'); t.href = 'tel:+39038171400';
      p.appendChild(t); p.appendChild(w); return p;
    };
    var mostra = function (nome) {
      var t = tipo[nome];
      esito.textContent = ''; esito.hidden = false; esito.className = 'esito esito--' + t;
      if (t === 'e') {
        esito.appendChild(crea('p', nome === 'Vigevano' ? 'Sì, siamo proprio a Vigevano' : 'Sì, lavoriamo anche ' + a(nome), 'esito__titolo'));
        esito.appendChild(crea('p', 'Caldaie BAXI, climatizzatori ed elettrodomestici da riparare: raccontateci cosa vi serve.'));
        esito.appendChild(pulsanti(nome));
      } else if (t === 'c') {
        esito.appendChild(crea('p', grande(a(nome)) + ' seguiamo le caldaie BAXI', 'esito__titolo'));
        esito.appendChild(crea('p', 'La vostra è ferma o da controllare? Chiamateci. Per i climatizzatori e per riparare gli elettrodomestici, invece, siete fuori zona. Se ne cercate uno nuovo, passate in negozio, in Corso Genova 112 a Vigevano.'));
        esito.appendChild(pulsanti(nome));
      } else {
        esito.appendChild(crea('p', nome + ' purtroppo è fuori zona', 'esito__titolo'));
        esito.appendChild(crea('p', 'Vi conviene un centro assistenza più vicino a voi. In negozio, a Vigevano, siete comunque i benvenuti.'));
      }
      var b = document.querySelector('.barra a[href*="wa.me"]'); // anche il WhatsApp in basso sa da dove scrivete
      if (b) b.href = 'https://wa.me/393208379401' + (t === 'n' ? '' : '?text=' + encodeURIComponent('Buongiorno, scrivo da ' + nome + '. '));
      evidenzia(nome);
    };
    var ultimo = ''; // lo stesso comune scritto e poi confermato con Invio si conta una volta sola
    var contaComune = function (nome, zona) { if (nome !== ultimo) conta('Comune cercato', { comune: nome, zona: zona }); ultimo = nome; };
    var chiedi = function (testo, daUtente) {
      var r = trova(testo);
      if (r.nome) {
        campo.value = r.nome; mostra(r.nome);
        if (daUtente) contaComune(r.nome, { e: 'tutto', c: 'solo caldaie', n: 'no' }[tipo[r.nome]]);
        return;
      }
      esito.textContent = ''; esito.hidden = false; esito.className = 'esito esito--n'; evidenzia(null);
      if (r.simili.length) {
        esito.appendChild(crea('p', 'Forse cercavate', 'esito__titolo'));
        var riga = crea('p', '', 'simili');
        r.simili.forEach(function (n) { var b = crea('button', n, 'tasto tasto--chiaro'); b.type = 'button'; b.addEventListener('click', function () { chiedi(n, true); }); riga.appendChild(b); });
        esito.appendChild(riga);
      } else {
        esito.appendChild(crea('p', 'Questo comune non è nel nostro elenco', 'esito__titolo'));
        var aiuto = crea('p', 'Ricontrollate com\'è scritto o, se abitate in una frazione, mettete il nome del comune. Se avete un dubbio, chiamate lo '), tel = crea('a', '0381 71400');
        tel.href = 'tel:+39038171400'; aiuto.appendChild(tel); aiuto.appendChild(document.createTextNode('.')); esito.appendChild(aiuto);
        if (daUtente) contaComune('non in elenco', 'no');
      }
    };
    cerca.addEventListener('submit', function (e) { e.preventDefault(); if (!campo.value.trim()) return campo.focus(); chiedi(campo.value, true); if (matchMedia('(pointer: coarse)').matches) campo.blur(); });
    campo.addEventListener('input', function () { if (tutti.indexOf(campo.value) > -1) chiedi(campo.value, true); });
    svg.addEventListener('click', function (e) {
      var n = e.target.getAttribute('data-n'); if (!n) return;
      chiedi(n, true);
      var r = esito.getBoundingClientRect(); // sul telefono la risposta è sopra la mappa
      if (r.top < 0 || r.bottom > innerHeight) esito.scrollIntoView({ block: 'center' });
    });
    intera.addEventListener('click', function () { evidenzia(null); });
    // Il comune scritto in home arriva dopo il #: così resta sul dispositivo e non passa dal server
    var arrivo = function () {
      var m = /^#comune=(.+)/.exec(location.hash), n = '';
      if (m) { try { n = decodeURIComponent(m[1]).slice(0, 60); } catch (e) { n = ''; } }
      if (n) { campo.value = n; chiedi(n, true); }
    };
    addEventListener('hashchange', arrivo); arrivo();
  }

  /* ---------- Ricerca in home ---------- */
  var home = document.getElementById('cerca-home');
  if (home) home.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = home.elements.comune.value.trim();
    location.href = '/zone-coperte/' + (n ? '#comune=' + encodeURIComponent(n) : '');
  });

  /* ---------- Moduli "scriveteci": preparano il testo, lo invia il cliente ---------- */
  document.querySelectorAll('form[data-wa]').forEach(function (f) {
    var c = f.elements.comune, avviso = f.querySelector('.modulo__comune'), per = f.getAttribute('data-zona');
    if (c && avviso && per) c.addEventListener('change', function () {
      var n = trova(c.value).nome, t = n && tipo[n], frase = '';
      if (n) {
        c.value = n;
        if (t === 'n') frase = n + ' purtroppo è fuori zona. Vi conviene un centro assistenza più vicino a voi.';
        else if (per !== 'caldaie' && t === 'c') frase = grande(a(n)) + ' seguiamo solo le caldaie BAXI.' + (per === 'elettrodomestici' ? ' Se l\'elettrodomestico è da cambiare, passate in negozio a Vigevano.' : '');
        else frase = n === 'Vigevano' ? 'Bene, siamo proprio a Vigevano.' : 'Bene, lavoriamo anche ' + a(n) + '.';
      }
      avviso.textContent = frase;
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var righe = [f.getAttribute('data-wa')];
      Array.prototype.forEach.call(f.elements, function (x) {
        if (!x.name || !x.value.trim()) return;
        righe.push(x.getAttribute('data-riga') + ': ' + x.value.trim());
      });
      conta('WhatsApp', { da: 'modulo' });
      location.href = WA + encodeURIComponent(righe.join('\n'));
    });
  });
})();
