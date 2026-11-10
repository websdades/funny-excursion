// Motor de conversión de divisas para Funny Excursions (Versión en español).
// Los precios se almacenan como números simples en destinations.js en una sola divisa (BASE).
// Este archivo los convierte para mostrarlos en MAD, EUR, USD o GBP, recuerda la elección del visitante
// y actualiza todo el sitio al realizar un cambio.
//
// Cargar ANTES de layout.js, app.js, trip-page.js y contact.js.
(function () {
  'use strict';

  var RATES = { USD: 1.12, EUR: 1, GBP: 0.84, MAD: 10.5 };  // por 1 dólar US
  var BASE = 'EUR';

  var LIST = [
    { code: 'MAD', name: 'Dirham', symbol: 'MAD', after: true, step: 5 },
    { code: 'EUR', name: 'Euro', symbol: '€', step: 1 },
    { code: 'USD', name: 'Dólar', symbol: '$', step: 1 },
    { code: 'GBP', name: 'Libra', symbol: '£', step: 1 },
  ];
  var DEFAULT = 'USD';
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
      if (EURO_REGIONS.indexOf(region) > -1 || region === 'ES') return 'EUR';
    } catch (e) {}
    return DEFAULT;
  }

  var saved = read();
  var current = byCode[saved] ? saved : guess();
  document.documentElement.dataset.currency = current;

  function toLocal(amount) {
    var c = byCode[current];
    return Math.round((amount / RATES[BASE] * RATES[current]) / c.step) * c.step;
  }

  function format(n, code) {
    var c = byCode[code || current];
    var s = Math.round(n).toLocaleString('en-US');
    return c.after ? s + ' ' + c.symbol : c.symbol + s;
  }

  var api = {
    list: LIST,
    rates: RATES,
    get code() { return current; },
    get isBase() { return current === BASE; },
    get base() { return BASE; },
    name: function (code) { return byCode[code || current].name; },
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