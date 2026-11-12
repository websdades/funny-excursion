// Währungsumrechnungs-Engine für Funny Ausflüge (Deutsche Version).
// Die Preise werden in destinations.js als einfache Zahlen in einer Basiswährung (BASE) gespeichert.
// Diese Datei konvertiert die Beträge zur Anzeige in MAD, EUR, USD oder GBP, speichert die Auswahl des Besuchers
// und aktualisiert bei einem Wechsel die gesamte Website.
//
// Vor layout.js, app.js, trip-page.js und contact.js laden.
(function () {
  'use strict';

  // Wechselkurse (ca. August 2026), identisch mit der englischen Version
  var RATES = { USD: 1.12, EUR: 1, GBP: 0.84, MAD: 10.5 };

  // Basiswährung der Zahlen in destinations.js (aktuell: Euro)
  var BASE = 'EUR';

  var LIST = [
    { code: 'EUR', name: 'Euro', symbol: '€', step: 1 },
    { code: 'MAD', name: 'Dirham', symbol: 'MAD', after: true, step: 5 },
    { code: 'USD', name: 'Dollar', symbol: '$', step: 1 },
    { code: 'GBP', name: 'Pfund', symbol: '£', step: 1 },
  ];
  var DEFAULT = 'EUR';
  var EURO_REGIONS = 'AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');

  var byCode = {};
  LIST.forEach(function (c) { byCode[c.code] = c; });

  function read() { try { return localStorage.getItem('fe_currency'); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem('fe_currency', v); } catch (e) {} }

  function guess() {
    try {
      var lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      var region = (lang.split('-')[1] || '').toUpperCase();
      if (region === 'MA') return 'MAD';
      if (region === 'GB') return 'GBP';
      if (region === 'US') return 'USD';
      if (EURO_REGIONS.indexOf(region) > -1 || lang.indexOf('de') === 0) return 'EUR';
    } catch (e) {}
    return DEFAULT;
  }

  var saved = read();
  var current = byCode[saved] ? saved : guess();
  document.documentElement.dataset.currency = current;

  function toLocal(amount) {
    var c = byCode[current] || byCode[DEFAULT];
    return Math.round((amount / RATES[BASE] * RATES[current]) / c.step) * c.step;
  }
  function format(n, code) {
    var c = byCode[code || current] || byCode[DEFAULT];
    var s = Math.round(n).toLocaleString('de-DE');
    return c.after ? s + ' ' + c.symbol : (c.symbol === '€' || c.symbol === 'MAD' ? s + ' ' + c.symbol : c.symbol + s);
  }

  var api = {
    list: LIST,
    rates: RATES,
    get code() { return current; },
    get isBase() { return current === BASE; },
    get base() { return BASE; },
    name: function (code) { return (byCode[code || current] || byCode[DEFAULT]).name; },
    set: function (code) {
      if (!byCode[code] || code === current) return;
      current = code;
      write(code);
      document.documentElement.dataset.currency = code;
      window.dispatchEvent(new CustomEvent('fe:currency', { detail: { code: code } }));
    },
    toLocal: toLocal,
    format: format,
    price: function (usd) { return format(toLocal(usd)); },
    total: function (usd, n) { return format(toLocal(usd) * n); },
    diff: function (usdA, usdB) { return format(toLocal(usdA) - toLocal(usdB)); },
    baseText: function (n) { return format(n, BASE) + ' ' + BASE; },
    usd: function (n) { return format(n, BASE); },
  };
  window.FE_CURRENCY = api;
})();