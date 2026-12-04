// Gemeinsame Kopfzeile, Fußzeile, WhatsApp-Button und Cookie-Hinweis (Deutsche Version).
(function () {
  'use strict';
  var PHONE_1 = '+212 632-902094', PHONE_2 = '+212 707-591335', WA = '212632902094';
  var NAV = [
    ['excursions.html', 'Ausflüge'],
    ['desert-tours.html', 'Wüstentouren'],
    ['activities.html', 'Aktivitäten'],
    ['blog.html', 'Blog'],
    ['transfers.html', 'Transfers'],
    ['about.html', 'Über uns'],
    ['contact.html', 'Kontakt'],
  ];

  function navLink(item, mobile) {
    var current = page === item[0];
    var base = mobile
      ? 'block rounded-xl px-4 py-3 text-base font-medium '
      : 'rounded-full px-4 py-2 text-sm font-medium ';
    var state = current ? 'bg-mist text-ink' : 'text-slate2 hover:text-ink';
    return '<a href="' + pageHref(item[0]) + '" class="' + base + state + '"' + (current ? ' aria-current="page"' : '') + '>' + item[1] + '</a>';
  }

  // ── Währungsmenü ──
  var FE = window.FE_CURRENCY;
  var CHECK = '<svg class="h-4 w-4 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  function currencyMenu() {
    if (!FE) return '';
    var items = FE.list.map(function (c) {
      var on = c.code === FE.code;
      return '<li role="none"><button type="button" role="menuitemradio" aria-checked="' + on + '" data-cur="' + c.code + '" class="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-mist">' +
        '<span><span class="font-semibold text-ink">' + c.name + '</span> <span class="text-slate2">(' + c.code + ')</span></span>' +
        '<span class="cur-check">' + (on ? CHECK : '') + '</span></button></li>';
    }).join('');
    return '<div class="relative" id="curWrap">' +
      '<button type="button" id="curBtn" class="flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink sm:gap-1.5 sm:px-3" aria-haspopup="true" aria-expanded="false" aria-controls="curMenu" aria-label="Währung : ' + FE.name() + '">' +
        '<span id="curLabel">' + FE.code + '</span>' +
        '<svg class="hidden h-3.5 w-3.5 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<ul id="curMenu" role="menu" aria-label="Wählen Sie Ihre Währung" hidden class="absolute right-0 top-12 z-50 w-60 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">' + items + '</ul>' +
    '</div>';
  }

  // ── Sprachauswahl ──
  var layoutScript = document.currentScript && document.currentScript.src;
  var layoutDir = layoutScript ? new URL('.', layoutScript).pathname : '/de/';
  var rootPrefix = layoutDir.replace(/(?:fr|es|de)\/$/, '');
  var currentPath = location.pathname.indexOf(rootPrefix) === 0
    ? location.pathname.slice(rootPrefix.length).replace(/^\/+/, '')
    : location.pathname.replace(/^\/+/, '');
  var parts = currentPath.split('/');
  var knownLangs = ['fr', 'es', 'de'];
  var currentLang = knownLangs.indexOf(parts[0]) >= 0 ? parts[0] : 'en';
  var relativeParts = currentLang === 'en' ? parts : parts.slice(1);
  var relativePage = relativeParts.join('/') || 'index.html';
  var page = relativeParts[relativeParts.length - 1] || 'index.html';
  function pageHref(file) { return (relativeParts[0] === 'blogs' ? '../' : '') + file; }
  var blogAliases = {
    'best-day-trips-from-marrakech.html': {en:'best-day-trips-from-marrakech.html',fr:'excursions-depuis-marrakech.html',es:'excursiones-desde-marrakech.html',de:'excursions-depuis-marrakech.html'},
    'agafay-desert-guide.html': {en:'agafay-desert-guide.html',fr:'guide-desert-agafay.html',es:'guia-desierto-agafay.html',de:'guide-desert-agafay.html'},
    'marrakech-to-essaouira-day-trip.html': {en:'marrakech-to-essaouira-day-trip.html',fr:'essaouira-depuis-marrakech.html',es:'essaouira-desde-marrakech.html',de:'essaouira-depuis-marrakech.html'},
    'ourika-valley-day-trip.html': {en:'ourika-valley-day-trip.html',fr:'vallee-de-lourika-guide.html',es:'valle-de-ourika-guia.html',de:'vallee-de-lourika-guide.html'},
    'ouzoud-waterfalls-guide.html': {en:'ouzoud-waterfalls-guide.html',fr:'cascades-ouzoud-guide.html',es:'cascadas-ouzoud-guia.html',de:'cascades-ouzoud-guide.html'},
    'morocco-sahara-desert-tour-guide.html': {en:'morocco-sahara-desert-tour-guide.html',fr:'guide-desert-agafay.html',es:'guia-desierto-agafay.html',de:'guide-desert-agafay.html'},
    'best-time-to-visit-marrakech.html': {en:'best-time-to-visit-marrakech.html',fr:'meilleure-periode-visiter-marrakech.html',es:'mejor-epoca-visitar-marrakech.html',de:'meilleure-periode-visiter-marrakech.html'},
    'what-to-pack-for-morocco.html': {en:'what-to-pack-for-morocco.html',fr:'que-mettre-valise-maroc.html',es:'que-llevar-maleta-marruecos.html',de:'que-mettre-valise-maroc.html'},
    'private-vs-group-tours-marrakech.html': {en:'private-vs-group-tours-marrakech.html',fr:'excursions-depuis-marrakech.html',es:'excursiones-desde-marrakech.html',de:'excursions-depuis-marrakech.html'},
    'marrakech-first-time-travel-guide.html': {en:'marrakech-first-time-travel-guide.html',fr:'que-faire-a-marrakech-en-3-jours.html',es:'que-hacer-en-marrakech-en-3-dias.html',de:'que-faire-a-marrakech-en-3-jours.html'},
    'marrakech-medina-guide.html': {en:'marrakech-medina-guide.html',fr:'guide-medina-marrakech.html',es:'guia-medina-marrakech.html',de:'guide-medina-marrakech.html'},
    'moroccan-food-to-try-marrakech.html': {en:'moroccan-food-to-try-marrakech.html',fr:'cuisine-marocaine-a-decouvrir.html',es:'gastronomia-marroqui-platos.html',de:'cuisine-marocaine-a-decouvrir.html'},
    'what-to-wear-in-morocco.html': {en:'what-to-wear-in-morocco.html',fr:'que-mettre-valise-maroc.html',es:'que-llevar-maleta-marruecos.html',de:'que-mettre-valise-maroc.html'},
    'atlas-mountains-from-marrakech.html': {en:'atlas-mountains-from-marrakech.html',fr:'montagnes-atlas-guide.html',es:'montanas-atlas-guia.html',de:'montagnes-atlas-guide.html'},
    'morocco-travel-budget-day-trips.html': {en:'morocco-travel-budget-day-trips.html',fr:'budget-voyage-maroc-excursions.html',es:'presupuesto-viaje-marruecos-excursiones.html',de:'budget-voyage-maroc-excursions.html'},
    'plan-day-trip-from-marrakech.html': {en:'plan-day-trip-from-marrakech.html',fr:'excursions-depuis-marrakech.html',es:'excursiones-desde-marrakech.html',de:'excursions-depuis-marrakech.html'},
    'responsible-travel-morocco.html': {en:'responsible-travel-morocco.html',fr:'cuisine-marocaine-a-decouvrir.html',es:'gastronomia-marroqui-platos.html',de:'cuisine-marocaine-a-decouvrir.html'},
    'agafay-vs-sahara-desert.html': {en:'agafay-vs-sahara-desert.html',fr:'guide-desert-agafay.html',es:'guia-desierto-agafay.html',de:'guide-desert-agafay.html'}
  };
  function targetHref(code) {
    var target = relativePage;
    var alias = blogAliases[page];
    if (!alias && relativeParts[0] === 'blogs') { Object.keys(blogAliases).some(function(k) { var candidate = blogAliases[k]; if (candidate.en === page || candidate.fr === page || candidate.es === page || candidate.de === page) { alias = candidate; return true; } return false; }); }
    if (relativeParts[0] === 'blogs') target = 'blog.html';
    if (code !== 'en') target = code + '/' + target;
    return rootPrefix + target;
  }
  function langMenu() {
    var items = [['de','Deutsch','DE'],['en','English','EN'],['fr','Français','FR'],['es','Español','ES']];
    var currentCode = currentLang.toUpperCase();
    return '<div class="relative" id="langWrap">' +
      '<button type="button" id="langBtn" class="flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink sm:gap-1.5 sm:px-3" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu" aria-label="Sprache wählen">' +
      '<span id="langLabel">' + currentCode + '</span><svg class="hidden h-3.5 w-3.5 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
      '<ul id="langMenu" role="menu" aria-label="Wählen Sie Ihre Sprache" hidden class="absolute right-0 top-12 z-50 w-44 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">' +
      items.map(function (x) { return '<li role="none"><a href="' + targetHref(x[0]) + '" role="menuitem" class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-mist"><span>' + x[1] + '</span><span class="text-slate2">(' + x[2] + ')</span></a></li>'; }).join('') +
      '</ul></div>';
  }
  var header =
    '<header class="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">' +
      '<nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Hauptnavigation">' +
        '<a href="' + pageHref('index.html') + '" class="flex items-center" aria-label="Funny Ausflüge — Startseite">' +
          '<img src="' + rootPrefix + 'images/logos/admin-ajax.png" alt="Funny Ausflüge" width="132" height="44" class="h-9 w-auto sm:h-11">' +
        '</a>' +
        '<div class="hidden items-center gap-1 lg:flex">' + NAV.map(function (i) { return navLink(i, false); }).join('') + '</div>' +
        '<div class="flex items-center gap-2">' +
          currencyMenu() +
          langMenu() +
          '<a href="' + pageHref('contact.html') + '" class="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white sm:px-5 transition-colors hover:bg-brand-600">Buchen</a>' +
          '<button id="menuToggle" type="button" class="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-mist lg:hidden" aria-label="Menü öffnen" aria-expanded="false" aria-controls="mobileNav">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</nav>' +
      '<div id="mobileNav" hidden class="border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden">' +
        NAV.map(function (i) { return navLink(i, true); }).join('') +
        '<div class="mt-3 border-t border-line pt-3 flex gap-2">' + ['de','en','fr','es'].map(function(c){return '<a href="' + targetHref(c) + '" class="flex-1 rounded-xl bg-mist px-3 py-2 text-center text-sm font-medium text-ink">' + c.toUpperCase() + '</a>';}).join('') + '</div>' +
      '</div>' +
    '</header>';

  function col(title, links) {
    return '<div><h3 class="font-display text-base font-semibold text-white">' + title + '</h3><ul class="mt-4 space-y-3 text-sm">' +
      links.map(function (l) { return '<li><a href="' + (/^https?:/.test(l[0]) ? l[0] : pageHref(l[0])) + '" class="text-white/70 hover:text-white">' + l[1] + '</a></li>'; }).join('') +
      '</ul></div>';
  }

  var footer =
    '<footer class="on-dark zellige bg-ink text-white">' +
      '<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">' +
        '<div class="grid gap-12 lg:grid-cols-12">' +
          '<div class="lg:col-span-5">' +
            '<a href="' + pageHref('index.html') + '" class="font-display text-2xl font-bold">Funny Ausflüge</a>' +
            '<p class="mt-4 max-w-sm text-white/70">Private Tagestouren und Gruppenausflüge, Wüstentouren, Outdoor-Aktivitäten und Flughafentransfers. Mit Sitz in Marrakesch, aktiv in ganz Marokko.</p>' +
            '<ul class="mt-6 space-y-2 text-sm text-white/80">' +
              '<li><a class="hover:text-white" href="tel:+212632902094">' + PHONE_1 + '</a></li>' +
              '<li><a class="hover:text-white" href="tel:+212707591335">' + PHONE_2 + '</a></li>' +
              '<li><a class="hover:text-white" href="mailto:funnyexcursions@gmail.com">funnyexcursions@gmail.com</a></li>' +
              '<li>Marrakesch 40000, Marokko</li>' +
            '</ul>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">' +
            col('Entdecken', [['excursions.html', 'Tagestouren'], ['desert-tours.html', 'Wüstentouren'], ['activities.html', 'Aktivitäten'], ['blog.html', 'Reiseblog']]) +
            col('Unternehmen', [['about.html', 'Über uns'], ['contact.html', 'Kontakt & Buchung']]) +
            col('Folgen Sie uns', [
              ['https://web.facebook.com/funnyexcursions', 'Facebook'],
              ['https://www.instagram.com/funnyexcursions/', 'Instagram'],
              ['https://www.tripadvisor.com/Attraction_Review-g293734-d18206285-Reviews-Funny_Excursions-Marrakech_Marrakech_Tensift_El_Haouz_Region.html', 'Tripadvisor'],
            ]) +
          '</div>' +
        '</div>' +
        '<div class="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">' +
          '<p>&copy; 2026 Funny Ausflüge, Marrakesch. Alle Rechte vorbehalten.</p>' +
          '<div class="flex gap-5"><a href="' + pageHref('transfers.html') + '" class="hover:text-white">Flughafentransfers</a><a href="' + pageHref('privacy.html') + '" class="hover:text-white">Datenschutz</a></div>' +
        '</div>' +
      '</div>' +
    '</footer>';

  var waMsg = 'Hallo Funny Ausflüge! Ich habe eine Frage zu: ' + document.title;
  var whatsapp =
    '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent(waMsg) + '" target="_blank" rel="noopener" aria-label="Über WhatsApp chatten" ' +
      'class="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105">' +
      '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
    '</a>';

  function mount(id, html, where) {
    var ph = document.getElementById(id);
    var t = document.createElement('template');
    t.innerHTML = html;
    if (ph) ph.replaceWith(t.content);
    else document.body.insertAdjacentElement(where, t.content.firstElementChild);
  }
  mount('site-header', header, 'afterbegin');
  mount('site-footer', footer, 'beforeend');
  document.body.insertAdjacentHTML('beforeend', whatsapp);

  // Währungsmenü Interaktion
  var curBtn = document.getElementById('curBtn'), curMenu = document.getElementById('curMenu');
  if (curBtn && curMenu && FE) {
    var curItems = function () { return [].slice.call(curMenu.querySelectorAll('[data-cur]')); };
    var curOpen = function (open, focus) {
      curMenu.hidden = !open;
      curBtn.setAttribute('aria-expanded', String(open));
      if (open) { var on = curItems().filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0] || curItems()[0]; if (focus !== false && on) on.focus(); }
    };
    curBtn.addEventListener('click', function () { curOpen(curMenu.hidden); });
    curBtn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); curOpen(true); } });
    curMenu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cur]');
      if (!b) return;
      FE.set(b.dataset.cur);
      curOpen(false);
      curBtn.focus();
    });
    curMenu.addEventListener('keydown', function (e) {
      var items = curItems(), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); curOpen(false); curBtn.focus(); }
      else if (e.key === 'Tab') { curOpen(false); }
    });
    document.addEventListener('click', function (e) { if (!curMenu.hidden && !e.target.closest('#curWrap')) curOpen(false); });
    window.addEventListener('fe:currency', function () {
      document.getElementById('curLabel').textContent = FE.code;
      curBtn.setAttribute('aria-label', 'Währung : ' + FE.name());
      curItems().forEach(function (b) {
        var on = b.dataset.cur === FE.code;
        b.setAttribute('aria-checked', String(on));
        b.querySelector('.cur-check').innerHTML = on ? CHECK : '';
      });
    });
  }

  // Sprachmenü Interaktion
  var langBtn = document.getElementById('langBtn'), langMenuEl = document.getElementById('langMenu');
  if (langBtn && langMenuEl) {
    var langOpen = function (open, focus) {
      langMenuEl.hidden = !open;
      langBtn.setAttribute('aria-expanded', String(open));
      if (open && focus !== false) {
        var firstItem = langMenuEl.querySelector('a');
        if (firstItem) firstItem.focus();
      }
    };
    langBtn.addEventListener('click', function () { langOpen(langMenuEl.hidden); });
    langBtn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); langOpen(true); } });
    document.addEventListener('click', function (e) { if (!langMenuEl.hidden && !e.target.closest('#langWrap')) langOpen(false); });
  }

  // Mobile Navigation
  var toggle = document.getElementById('menuToggle'), panel = document.getElementById('mobileNav');
  function setMenu(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  }
  toggle.addEventListener('click', function () { setMenu(panel.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) setMenu(false); });

  // Cookie-Hinweis
  try { if (localStorage.getItem('cookiesAccepted')) return; } catch (e) { return; }
  var bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Cookie-Hinweis');
  bar.className = 'fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 rounded-2xl bg-ink p-4 text-sm text-white shadow-2xl sm:left-5 sm:right-auto sm:max-w-md sm:flex-row sm:items-center';
  bar.innerHTML = '<p class="flex-1 text-white/85">Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern. <a href="' + pageHref('privacy.html') + '" class="underline">Mehr erfahren</a></p>' +
    '<button type="button" class="rounded-full bg-sun px-5 py-2 font-semibold text-ink hover:bg-sun-600">Akzeptieren</button>';
  bar.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem('cookiesAccepted', 'true'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();
