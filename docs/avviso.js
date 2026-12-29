// Avviso di chiusura in cima a ogni pagina: compare e sparisce da solo.
// Per le prossime chiusure si cambiano solo queste righe: dal giorno, al giorno (compresi), testo.
var AVVISI = [
  ['2026-12-29', '2026-12-31', "Giovedì 31 dicembre siamo aperti solo la mattina, 8-12. Siamo chiusi l'1, il 2 e il 6 gennaio."],
  ['2027-01-01', '2027-01-02', "Siamo chiusi l'1, il 2 e il 6 gennaio."],
  ['2027-01-03', '2027-01-06', 'Mercoledì 6 gennaio siamo chiusi.']
];

// Questo file si carica prima della testata, così la pagina non salta. Non spostarlo in fondo.
(function () {
  document.documentElement.classList.add('js');
  var ora = new Date();
  var oggi = ora.getFullYear() + '-' + ('0' + (ora.getMonth() + 1)).slice(-2) + '-' + ('0' + ora.getDate()).slice(-2);
  var qui = document.currentScript;
  AVVISI.forEach(function (a) {
    if (oggi < a[0] || oggi > a[1]) return;
    var p = document.createElement('p');
    p.className = 'avviso';
    p.textContent = a[2];
    qui.parentNode.insertBefore(p, qui);
  });
})();
