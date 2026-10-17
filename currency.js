// Currency switcher engine for Funny Excursions.
// Your prices are stored in US dollars in destinations.js ("$59"). This file converts them
// for display in MAD, EUR, USD or GBP, remembers the visitor's choice, and tells the rest
// of the site to redraw when it changes.
//
// Load it BEFORE layout.js, app.js, trip-page.js and contact.js.
(function () {
  'use strict';

  // ═════════════════════════════════════════════════════════════════════
  //  EDIT HERE — how many units of each currency equal 1 US dollar.
  //  Approximate rates from August 2026. Change them whenever you like;
  //  every price on the site updates by itself.
  // ═════════════════════════════════════════════════════════════════════
  var RATES = { USD: 1, EUR: 0.87, GBP: 0.74, MAD: 9.3 };

  // Order = order in the header menu.
  // step = prices are rounded to the nearest multiple of this (MAD by 5, so 548.7 shows as 550 MAD).
  var LIST = [
    { code: 'MAD', name: 'Dirham', symbol: 'MAD', after: true, step: 5 },
    { code: 'EUR', name: 'Euro', symbol: '€', step: 1 },
    { code: 'USD', name: 'Dollar', symbol: '$', step: 1 },
    { code: 'GBP', name: 'Pound', symbol: '£', step: 1 },
  ];
  var DEFAULT = 'USD';
  var EURO_REGIONS = 'AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');

  var byCode = {};
  LIST.forEach(function (c) { byCode[c.code] = c; });

  function read() { try { return localStorage.getItem('fe_currency'); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem('fe_currency', v); } catch (e) {} }

  // First visit only: pick a sensible currency from the browser's region (fr-MA -> MAD, en-GB -> GBP, fr-FR -> EUR)
  function guess() {
    try {
      var lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      var region = (lang.split('-')[1] || '').toUpperCase();
      if (region === 'MA') return 'MAD';
      if (region === 'GB') return 'GBP';
      if (EURO_REGIONS.indexOf(region) > -1) return 'EUR';
    } catch (e) {}
    return DEFAULT;
  }

  var saved = read();
  var current = byCode[saved] ? saved : guess();
  document.documentElement.dataset.currency = current;

  // USD amount -> whole, nicely rounded amount in the current currency
  function toLocal(usd) {
    var c = byCode[current];
    return Math.round((usd * RATES[current]) / c.step) * c.step;
  }
  // number in the current currency -> "€51", "550 MAD", "$59", "£44"
  function format(n, code) {
    var c = byCode[code || current];
    var s = Math.round(n).toLocaleString('en-US');
    return c.after ? s + ' ' + c.symbol : c.symbol + s;
  }

  var api = {
    list: LIST,
    rates: RATES,
    get code() { return current; },
    get isBase() { return current === 'USD'; },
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
    // per-person price from a USD amount
    price: function (usd) { return format(toLocal(usd)); },
    // total = the DISPLAYED per-person price x travelers, so the numbers on screen always add up
    total: function (usd, n) { return format(toLocal(usd) * n); },
    // difference between two USD prices, using the displayed (rounded) values
    diff: function (usdA, usdB) { return format(toLocal(usdA) - toLocal(usdB)); },
    usd: function (n) { return format(n, 'USD'); },
  };
  window.FE_CURRENCY = api;
})();
