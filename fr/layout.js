// Shared header, footer, WhatsApp button and cookie notice (French Version).
(function () {
  'use strict';
  var PHONE_1 = '+212 632-902094', PHONE_2 = '+212 707-591335', WA = '212632902094';
  
  var pathname = location.pathname;
  var isFrenchSub = pathname.indexOf('/fr/') > -1;
  var isBlogArticle = pathname.indexOf('/blogs/') > -1;

  // تحديد بادئة المسار للخروج من المجلدات الفرعية (مثل /fr/blogs/) إلى الجذر أو مجلد اللغة
  var prefix = '';
  if (isBlogArticle) {
    prefix = '../../';
  } else if (isFrenchSub) {
    prefix = '../';
  }

  var baseNavPrefix = isBlogArticle ? '../' : '';
  var NAV = [
    [baseNavPrefix + 'excursions.html', 'Excursions'],
    [baseNavPrefix + 'desert-tours.html', 'Circuits désert'],
    [baseNavPrefix + 'activities.html', 'Activités'],
    [baseNavPrefix + 'blog.html', 'Blog'],
    [baseNavPrefix + 'transfers.html', 'Transferts'],
    [baseNavPrefix + 'about.html', 'À propos'],
    [baseNavPrefix + 'contact.html', 'Contact'],
  ];

  var page = pathname.split('/').pop() || 'index.html';
  var noFr = document.body.hasAttribute('data-no-fr');

  function navLink(item, mobile) {
    var current = pathname.indexOf(item[0].replace('../', '')) > -1;
    var base = mobile
      ? 'block rounded-xl px-4 py-3 text-base font-medium '
      : 'rounded-full px-4 py-2 text-sm font-medium ';
    var state = current ? 'bg-mist text-ink' : 'text-slate2 hover:text-ink';
    return '<a href="' + item[0] + '" class="' + base + state + '"' + (current ? ' aria-current="page"' : '') + '>' + item[1] + '</a>';
  }

  // ── Currency switcher ──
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
      '<button type="button" id="curBtn" class="flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink sm:gap-1.5 sm:px-3" aria-haspopup="true" aria-expanded="false" aria-controls="curMenu" aria-label="Devise : ' + FE.name() + '">' +
        '<span id="curLabel">' + FE.code + '</span>' +
        '<svg class="hidden h-3.5 w-3.5 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<ul id="curMenu" role="menu" aria-label="Choisissez votre devise" hidden class="absolute right-0 top-12 z-50 w-60 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">' + items + '</ul>' +
    '</div>';
  }

  // ── Language switcher dropdown (إعادة توجيه ذكية لمقالات المدونة وصفحات اللغة الفرنسية) ──
  function langMenu() {
    var targetEn, targetFr, targetEs, targetDe;

    if (isBlogArticle) {
      targetEn = '../../blog.html';
      targetFr = '../blog.html';
      targetEs = '../../es/blog.html';
      targetDe = '../../de/blog.html';
    } else {
      targetEn = '../' + page;
      targetFr = page;
      targetEs = '../es/' + page;
      targetDe = '../de/' + page;
    }

    return '<div class="relative" id="langWrap">' +
      '<button type="button" id="langBtn" class="flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink sm:gap-1.5 sm:px-3" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu" aria-label="Choisir la langue">' +
        '<span id="langLabel">FR</span>' +
        '<svg class="hidden h-3.5 w-3.5 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<ul id="langMenu" role="menu" aria-label="Choisissez votre langue" hidden class="absolute right-0 top-12 z-50 w-44 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-line">' +
        '<li role="none"><a href="' + targetEn + '" role="menuitem" class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-mist"><span>English</span> <span class="text-slate2">(EN)</span></a></li>' +
        '<li role="none"><a href="' + targetFr + '" role="menuitem" class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-mist"><span>Français</span> <span class="text-slate2">(FR)</span></a></li>' +
        '<li role="none"><a href="' + targetEs + '" role="menuitem" class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-mist"><span>Español</span> <span class="text-slate2">(ES)</span></a></li>' +
        '<li role="none"><a href="' + targetDe + '" role="menuitem" class="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-mist"><span>Deutsch</span> <span class="text-slate2">(DE)</span></a></li>' +
      '</ul>' +
    '</div>';
  }

  var header =
    '<header class="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">' +
      '<nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Principal">' +
        '<a href="' + prefix + 'index.html" class="flex items-center" aria-label="Funny Excursions — accueil">' +
          '<img src="' + prefix + 'images/logos/admin-ajax.png" alt="Funny Excursions" width="132" height="44" class="h-9 w-auto sm:h-11">' +
        '</a>' +
        '<div class="hidden items-center gap-1 lg:flex">' + NAV.map(function (i) { return navLink(i, false); }).join('') + '</div>' +
        '<div class="flex items-center gap-2">' +
          currencyMenu() +
          (noFr ? '' : langMenu()) +
          '<a href="' + prefix + 'contact.html" class="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white sm:px-5 transition-colors hover:bg-brand-600">Réserver</a>' +
          '<button id="menuToggle" type="button" class="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-mist lg:hidden" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobileNav">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</nav>' +
      '<div id="mobileNav" hidden class="border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden">' +
        NAV.map(function (i) { return navLink(i, true); }).join('') +
        (noFr ? '' : '<div class="mt-3 border-t border-line pt-3 flex gap-2">' +
                     '<a href="../' + page + '" class="flex-1 rounded-xl bg-mist px-3 py-2 text-center text-sm font-medium text-ink">EN</a>' +
                     '<a href="' + page + '" class="flex-1 rounded-xl bg-mist px-3 py-2 text-center text-sm font-medium text-ink">FR</a>' +
                     '<a href="../es/' + page + '" class="flex-1 rounded-xl bg-mist px-3 py-2 text-center text-sm font-medium text-ink">ES</a>' +
                     '<a href="' + (isBlogArticle ? '../../de/blog.html' : '../de/' + page) + '" class="flex-1 rounded-xl bg-mist px-3 py-2 text-center text-sm font-medium text-ink">DE</a>' +
                     '</div>') +
      '</div>' +
    '</header>';

  function col(title, links) {
    return '<div><h3 class="font-display text-base font-semibold text-white">' + title + '</h3><ul class="mt-4 space-y-3 text-sm">' +
      links.map(function (l) { return '<li><a href="' + prefix + l[0] + '" class="text-white/70 hover:text-white">' + l[1] + '</a></li>'; }).join('') +
      '</ul></div>';
  }

  var footer =
    '<footer class="on-dark zellige bg-ink text-white">' +
      '<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">' +
        '<div class="grid gap-12 lg:grid-cols-12">' +
          '<div class="lg:col-span-5">' +
            '<a href="' + prefix + 'index.html" class="font-display text-2xl font-bold">Funny Excursions</a>' +
            '<p class="mt-4 max-w-sm text-white/70">Excursions privées et en groupe, circuits dans le désert, activités en plein air et transferts aéroport. Basé à Marrakech, couvrant tout le Maroc.</p>' +
            '<ul class="mt-6 space-y-2 text-sm text-white/80">' +
              '<li><a class="hover:text-white" href="tel:+212632902094">' + PHONE_1 + '</a></li>' +
              '<li><a class="hover:text-white" href="tel:+212707591335">' + PHONE_2 + '</a></li>' +
              '<li><a class="hover:text-white" href="mailto:fexcursions@gmail.com">fexcursions@gmail.com</a></li>' +
              '<li>Marrakech 40000, Maroc</li>' +
            '</ul>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">' +
            col('Explorer', [['excursions.html', 'Excursions'], ['desert-tours.html', 'Circuits désert'], ['activities.html', 'Activités'], ['blog.html', 'Blog de voyage']]) +
            col('Entreprise', [['about.html', 'À propos'], ['contact.html', 'Contact et réservation']]) +
            col('Suivez-nous', [
              ['https://web.facebook.com/funnyexcursions', 'Facebook'],
              ['https://www.instagram.com/funnyexcursions/', 'Instagram'],
              ['https://www.tripadvisor.com/Attraction_Review-g293734-d18206285-Reviews-Funny_Excursions-Marrakech_Marrakech_Tensift_El_Haouz_Region.html', 'Tripadvisor'],
            ]) +
          '</div>' +
        '</div>' +
        '<div class="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">' +
          '<p>&copy; 2026 Funny Excursions, Marrakech. Tous droits réservés.</p>' +
          '<div class="flex gap-5"><a href="' + prefix + 'transfers.html" class="hover:text-white">Transferts aéroport</a><a href="' + prefix + 'privacy.html" class="hover:text-white">Confidentialité</a></div>' +
        '</div>' +
      '</div>' +
    '</footer>';

  var waMsg = 'Bonjour Funny Excursions ! J\'ai une question concernant : ' + document.title;
  var whatsapp =
    '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent(waMsg) + '" target="_blank" rel="noopener" aria-label="Discuter sur WhatsApp" ' +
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

  // Currency menu behaviour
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
      curBtn.setAttribute('aria-label', 'Devise : ' + FE.name());
      curItems().forEach(function (b) {
        var on = b.dataset.cur === FE.code;
        b.setAttribute('aria-checked', String(on));
        b.querySelector('.cur-check').innerHTML = on ? CHECK : '';
      });
    });
  }

  // Language menu behaviour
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

  // Mobile menu
  var toggle = document.getElementById('menuToggle'), panel = document.getElementById('mobileNav');
  function setMenu(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  toggle.addEventListener('click', function () { setMenu(panel.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) setMenu(false); });

  // Cookie notice
  try { if (localStorage.getItem('cookiesAccepted')) return; } catch (e) { return; }
  var bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Avis sur les cookies');
  bar.className = 'fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 rounded-2xl bg-ink p-4 text-sm text-white shadow-2xl sm:left-5 sm:right-auto sm:max-w-md sm:flex-row sm:items-center';
  bar.innerHTML = '<p class="flex-1 text-white/85">Nous utilisons des cookies pour améliorer votre expérience. <a href="' + prefix + 'privacy.html" class="underline">En savoir plus</a></p>' +
    '<button type="button" class="rounded-full bg-sun px-5 py-2 font-semibold text-ink hover:bg-sun-600">Accepter</button>';
  bar.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem('cookiesAccepted', 'true'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();