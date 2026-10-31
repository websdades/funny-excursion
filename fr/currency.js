// Moteur de conversion des devises pour Funny Excursions (Version française).
// Les prix sont stockés sous forme de nombres simples dans destinations.js dans une seule devise (BASE).
// Ce fichier les convertit pour l'affichage en MAD, EUR, USD ou GBP, mémorise le choix du visiteur,
// et actualise l'ensemble du site lors d'un changement.
//
// À charger AVANT layout.js, app.js, trip-page.js et contact.js.
(function () {
  'use strict';

  // ═════════════════════════════════════════════════════════════════════
  //  MODIFIER ICI — taux de change par rapport à 1 dollar américain (USD).
  //  Taux approximatifs d'août 2026. Modifiez-les à tout moment ;
  //  tous les prix du site se mettront à jour automatiquement.
  // ═════════════════════════════════════════════════════════════════════
  var RATES = { USD: 1, EUR: 0.87, GBP: 0.74, MAD: 9.3 };   // pour 1 dollar US

  // ═════════════════════════════════════════════════════════════════
  //  MODIFIER ICI — la devise dans laquelle les prix de destinations.js sont rédigés.
  //  'USD' = les chiffres de votre grille tarifaire sont en dollars US,
  //  'EUR' = ils sont en euros, etc. Les visiteurs choisissant la même devise
  //  verront vos chiffres exacts ; les autres verront une conversion.
  // ═════════════════════════════════════════════════════════════════
  var BASE = 'USD';

  // Order = ordre dans le menu de l'en-tête.
  // step = les prix sont arrondis au multiple le plus proche (MAD par 5, ex: 548.7 devient 550 MAD).
  var LIST = [
    { code: 'MAD', name: 'Dirham', symbol: 'MAD', after: true, step: 5 },
    { code: 'EUR', name: 'Euro', symbol: '€', step: 1 },
    { code: 'USD', name: 'Dollar', symbol: '$', step: 1 },
    { code: 'GBP', name: 'Livre', symbol: '£', step: 1 },
  ];
  var DEFAULT = 'USD';
  var EURO_REGIONS = 'AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');

  var byCode = {};
  LIST.forEach(function (c) { byCode[c.code] = c; });

  function read() { try { return localStorage.getItem('fe_currency'); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem('fe_currency', v); } catch (e) {} }

  // Première visite uniquement : sélection d'une devise cohérente selon la région du navigateur (fr-MA -> MAD, en-GB -> GBP, fr-FR -> EUR)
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

  // Montant en devise BASE -> montant entier joliment arrondi dans la devise courante
  function toLocal(amount) {
    var c = byCode[current];
    return Math.round((amount / RATES[BASE] * RATES[current]) / c.step) * c.step;
  }
  // Nombre dans la devise courante -> "51 €", "550 MAD", "$59", "£44"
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
    // Un prix rédigé en devise BASE, affiché dans la devise du visiteur
    price: function (usd) { return format(toLocal(usd)); },
    // Total = prix par personne affiché x nombre de voyageurs, pour que les totaux affichés correspondent toujours
    total: function (usd, n) { return format(toLocal(usd) * n); },
    // Différence entre deux prix USD, utilisant les valeurs affichées (arrondies)
    diff: function (usdA, usdB) { return format(toLocal(usdA) - toLocal(usdB)); },
    // Un montant en devise BASE avec son code : "$177 USD" (utilisé dans les e-mails)
    baseText: function (n) { return format(n, BASE) + ' ' + BASE; },
    usd: function (n) { return format(n, BASE); },   // Conservé pour l'ancien code
  };
  window.FE_CURRENCY = api;
})();