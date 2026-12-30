// ORARI DEL NEGOZIO. Si cambia solo questa parte in alto: le tabelle di tutte le pagine si aggiornano da sole.
window.ORARI = {
  // da lunedì a domenica: [mattina, pomeriggio]; '' vuol dire chiuso
  normale: {
    lunedì:    ['8-12', '14-18'],
    martedì:   ['8-12', '14-18'],
    mercoledì: ['8-12', '14-18'],
    giovedì:   ['8-12', '14-18'],
    venerdì:   ['8-12', '14-18'],
    sabato:    ['8-12', ''],
    domenica:  ['', '']
  },
  // giorni diversi dal solito: 'anno-mese-giorno': [mattina, pomeriggio]
  speciali: {
    '2026-12-31': ['8-12', ''],
    '2027-01-01': ['', ''],
    '2027-01-02': ['', ''],
    '2027-01-06': ['', '']
  }
};
