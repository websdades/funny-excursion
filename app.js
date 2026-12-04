// Funny Excursions — listings, flexible Private/Group choice, booking panel, newsletter.
(function () {
  'use strict';

  var D = window.destData || {};
  var WA = '212632902094';

  // Order of trips per page
  var LISTS = {
    excursions: ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', ],
    tours: ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5'],
    activities: ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute','agafay'],
  };
  // Filter chips (edit freely)
  var CATS = {
    excursions: [
      ['Mountains & kasbahs', ['ourika', 'troisvallees', 'imlil', 'aitbenhaddou']],
      ['Coast & cities', ['essaouira', 'agadir']],
      ['Nature & desert', ['ouzoud', 'safran', ]],
    ],
    activities: [
      ['City & culture', ['citytour', 'historictour', 'fantasia']],
      ['Riding & desert', ['camelride', 'horseback', 'agafaycombo', 'agafaylunch',]],
      ['Adventure & air', ['quad', 'buggy', 'parachute', 'balloon','agafay']],
    ],
  };
  // Wording for the two ways to travel — edit here to change it everywhere
  var MODES = {
    private: { label: 'Private', blurb: 'Your own vehicle and driver-guide. You set the pace.' },
    group: { label: 'Group', blurb: 'Share the trip with other travelers and pay less.' },
  };

  // ── helpers ──
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };
  // Everything about prices lives in pricing.js (FE_PRICING) and currency.js (FE_CURRENCY)
  var FP = window.FE_PRICING;
  var hasGroup = function (d) { return FP.hasGroup(d); };
  var safeMode = function (d, m) { return FP.safeType(d, m); };

  // ── state: one global mode + optional per-trip overrides ──
  var mode = 'private';
  try { mode = localStorage.getItem('fe_mode') === 'group' ? 'group' : 'private'; } catch (e) {}
  var people = 2;
  try { people = Math.min(20, Math.max(2, parseInt(localStorage.getItem('fe_people'), 10) || 2)); } catch (e) {}
  var cardMode = {};
  var view = {};
  document.documentElement.dataset.mode = mode;

  function syncSeg(seg, m) {
    seg.dataset.m = m;
    seg.querySelectorAll('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === m)); });
  }
  // Change one trip only
  function applyCardMode(article, m) {
    var d = D[article.dataset.id];
    m = safeMode(d, m);
    article.dataset.m = m;
    cardMode[article.dataset.id] = m;
    article.querySelectorAll('.seg').forEach(function (s) { syncSeg(s, m); });
  }
  // Change every trip on the page
  function setMode(m) {
    mode = m === 'group' ? 'group' : 'private';
    cardMode = {};
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('fe_mode', mode); } catch (e) {}
    document.querySelectorAll('.seg[data-global]').forEach(function (s) { syncSeg(s, mode); });
    document.querySelectorAll('[data-global-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.globalMode === mode)); });
    document.querySelectorAll('article[data-id]').forEach(function (a) { applyCardMode(a, mode); });
  }

  // ── rendering blocks ──
  function image(d, cls, lazy) {
    return '<img src="' + esc(d.image) + '" data-fallback="' + esc(d.wpFallback || '') + '" alt="' + esc(d.title) + '"' + (lazy === false ? '' : ' loading="lazy"') + ' class="' + cls + '">';
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.fallback && !t.dataset.tried) { t.dataset.tried = '1'; t.src = t.dataset.fallback; }
  }, true);

  function seg(m, cls, global) {
    return '<div class="seg ' + (cls || '') + '"' + (global ? ' data-global' : '') + ' data-m="' + m + '" role="group" aria-label="Travel style">' +
      '<span class="seg-pill"></span>' +
      '<button type="button" data-set="private" aria-pressed="' + (m === 'private') + '">Private</button>' +
      '<button type="button" data-set="group" aria-pressed="' + (m === 'group') + '">Group</button></div>';
  }

  // The price on a card.
  //   Trips: Private = one price per trip, Group = per person (with a one-tap hint to switch)
  //   Activities: one price per person, with a line about transport
  function priceBlock(d, opts) {
    opts = opts || {};
    var big = opts.big || 'text-3xl';
    var dark = opts.dark;
    var muted = dark ? 'text-white/65' : 'text-slate2';
    var hint = dark ? 'text-sun' : 'text-brand';
    var one = function (type) {
      var h = FP.headlineText(d, type);
      return '<p class="font-display ' + big + ' font-bold leading-none">' + esc(h.text) + '</p>' +
        '<p class="mt-1 text-xs ' + muted + '">' + h.per + '</p>';
    };
    if (FP.kind(d) === 'activity') {
      var th = FP.transportHint(d);
      return '<div class="p-private">' + one('private') +
        (th && !opts.noHint ? '<p class="mt-1 text-xs font-semibold ' + muted + '">' + esc(th) + '</p>' : '') + '</div>';
    }
    var priv = '<div class="p-private">' + one('private');
    if (hasGroup(d) && !opts.noHint) {
      priv += '<button type="button" data-switch="group" class="mt-1 text-left text-xs font-semibold ' + hint + ' underline underline-offset-2">' +
        'Join a group from ' + esc(FP.headlineText(d, 'group').text) + ' per person</button>';
    } else if (!hasGroup(d)) {
      priv += '<p class="mt-1 text-xs font-semibold ' + muted + '">Private trips only</p>';
    }
    priv += '</div>';
    var grp = '';
    if (hasGroup(d)) {
      grp = '<div class="p-group">' + one('group') +
        (opts.noHint ? '' : '<button type="button" data-switch="private" class="mt-1 text-left text-xs font-semibold ' + hint + ' underline underline-offset-2">' +
          'Prefer it private? ' + esc(FP.headlineText(d, 'private').text) + ' per trip</button>') + '</div>';
    }
    return priv + grp;
  }

  var ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  function goBtn(id, d) {
    return '<button type="button" data-open="' + id + '" class="go grid h-11 w-11 shrink-0 place-items-center rounded-full" tabindex="-1" aria-hidden="true">' + ARROW + '</button>';
  }
  function titleBtn(id, d, cls, light) {
    return '<a href="' + window.FE_ROUTES.trip(id) + '" data-open="' + id + '" class="text-left after:absolute after:inset-0 after:content-[\'\'] ' + (cls || '') + '">' + esc(d.title) + '</a>';
  }
  var ringCls = 'ring-1 ring-line transition-shadow hover:ring-brand/40 focus-within:ring-2 focus-within:ring-ink';

  var VARIANTS = {
    // Vertical card: day trips & activities
    card: function (id, d, m) {
      m = safeMode(d, m);
      return '<article class="relative flex flex-col overflow-hidden rounded-3xl bg-white ' + ringCls + '" data-id="' + id + '" data-m="' + m + '">' +
        '<div class="relative aspect-[4/3] overflow-hidden bg-mist">' + image(d, 'h-full w-full object-cover') +
          '<span class="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">' + esc(d.duration) + '</span>' +
        '</div>' +
        '<div class="flex flex-1 flex-col p-5">' +
          '<h3 class="font-display text-xl font-semibold leading-snug text-ink">' + titleBtn(id, d) + '</h3>' +
          '<p class="mt-2 line-clamp-2 text-sm leading-relaxed text-slate2">' + esc(d.description) + '</p>' +
          '<div class="relative z-10 mt-auto pt-5">' +
            (hasGroup(d) ? seg(m) : '') +
            '<div class="mt-4 flex items-end justify-between gap-3"><div>' + priceBlock(d) + '</div>' + goBtn(id, d) + '</div>' +
          '</div>' +
        '</div></article>';
    },
    // Wide row: multi-day tours
    row: function (id, d, m) {
      m = safeMode(d, m);
      return '<article class="relative grid overflow-hidden rounded-3xl bg-white ' + ringCls + ' md:grid-cols-[300px_1fr]" data-id="' + id + '" data-m="' + m + '">' +
        '<div class="aspect-[16/10] overflow-hidden bg-mist md:aspect-auto">' + image(d, 'h-full w-full object-cover') + '</div>' +
        '<div class="flex flex-col justify-between gap-6 p-6 md:p-8 lg:flex-row lg:items-center">' +
          '<div class="max-w-xl">' +
            '<p class="text-sm font-semibold text-brand">' + esc(d.duration) + '</p>' +
            '<h3 class="mt-1 font-display text-2xl font-semibold leading-snug text-ink">' + titleBtn(id, d) + '</h3>' +
            '<p class="mt-2 line-clamp-2 text-slate2">' + esc(d.description) + '</p>' +
          '</div>' +
          '<div class="relative z-10 flex flex-col gap-4 lg:w-64 lg:shrink-0">' +
            (hasGroup(d) ? seg(m) : '') +
            '<div>' + priceBlock(d) + '</div>' +
            '<button type="button" data-open="' + id + '" class="cta-mode rounded-full px-6 py-3 text-center text-sm font-semibold">Choose dates and book</button>' +
          '</div>' +
        '</div></article>';
    },
    // Compact row for dark sections
    compact: function (id, d, m) {
      m = safeMode(d, m);
      return '<article class="on-dark relative flex flex-col gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-sun sm:flex-row sm:items-center sm:justify-between" data-id="' + id + '" data-m="' + m + '">' +
        '<div><h3 class="font-display text-lg font-semibold text-white">' + titleBtn(id, d) + '</h3>' +
        '<p class="mt-0.5 text-sm text-white/65">' + esc(d.duration) + '</p></div>' +
        '<div class="relative z-10 flex items-center gap-4 sm:shrink-0">' +
          '<div class="min-w-[4.5rem]">' + priceBlock(d, { big: 'text-2xl', dark: true, noHint: true }) + '</div>' +
          (hasGroup(d) ? seg(m, 'seg-sm') : '') +
          goBtn(id, d) +
        '</div></article>';
    },
  };

  // ── lists, filters, sorting ──
  function visibleIds(el) {
    var name = el.dataset.list;
    var ids = (el.dataset.ids ? el.dataset.ids.split(',') : LISTS[name] || []).filter(function (id) { return D[id] && !D[id].archived; });
    var v = view[name];
    if (v && v.cat !== undefined && v.cat !== null) {
      var group = (CATS[name] || [])[v.cat];
      if (group) ids = ids.filter(function (id) { return group[1].indexOf(id) > -1; });
    }
    if (v && v.sort === 'price') {
      ids = ids.slice().sort(function (a, b) {
        return FP.sortKey(D[a], safeMode(D[a], cardMode[a] || mode)) - FP.sortKey(D[b], safeMode(D[b], cardMode[b] || mode));
      });
    }
    return ids;
  }
  function renderList(el) {
    var make = VARIANTS[el.dataset.variant || 'card'];
    var ids = visibleIds(el);
    el.innerHTML = ids.map(function (id) { return make(id, D[id], cardMode[id] || mode); }).join('');
    var count = document.querySelector('[data-count="' + el.dataset.list + '"]');
    if (count) count.textContent = ids.length + (ids.length === 1 ? ' trip' : ' trips');
  }
  function renderFilters(el) {
    var name = el.dataset.filters;
    var cats = CATS[name] || [];
    var v = view[name] = view[name] || { cat: null, sort: 'default' };
    var all = (LISTS[name] || []).length;
    el.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-4">' +
        '<div class="flex flex-wrap gap-2" role="group" aria-label="Filter trips">' +
          '<button type="button" class="chip" data-chip="all" aria-pressed="' + (v.cat === null) + '">All (' + all + ')</button>' +
          cats.map(function (c, i) { return '<button type="button" class="chip" data-chip="' + i + '" aria-pressed="' + (v.cat === i) + '">' + esc(c[0]) + '</button>'; }).join('') +
        '</div>' +
        '<div class="flex items-center gap-4 text-sm text-slate2"><span data-count="' + name + '"></span>' +
          '<label class="flex items-center gap-2">Sort by ' +
            '<select data-sort="' + name + '" class="rounded-full border border-line bg-white px-4 py-2 font-medium text-ink">' +
              '<option value="default"' + (v.sort === 'default' ? ' selected' : '') + '>Recommended</option>' +
              '<option value="price"' + (v.sort === 'price' ? ' selected' : '') + '>Price: low to high</option>' +
            '</select></label></div>' +
      '</div>';
  }
  function renderAll() {
    document.querySelectorAll('[data-filters]').forEach(renderFilters);
    document.querySelectorAll('[data-list]').forEach(renderList);
    document.querySelectorAll('[data-mode-switch]').forEach(function (el) {
      el.outerHTML = seg(mode, 'seg-lg', true);
    });
    document.querySelectorAll('[data-global-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.globalMode === mode)); });
  }

  // Navigate to the single dynamic product page (trip.html?id=…)
  function openTrip(id, type) {
    var d = D[id];
    if (!d) return;
    var m = safeMode(d, type || mode);
    // activities have no Private/Group choice, so no "type" in their address
    try { localStorage.setItem('fe_mode', m); } catch (e) {}
    var url = window.FE_ROUTES.trip(id);
    location.href = url;
  }
  // ── one delegated click handler ──
  document.addEventListener('click', function (e) {
    var t = e.target;
    var g = t.closest('[data-global-mode]');
    if (g) { setMode(g.dataset.globalMode); return; }

    var setBtn = t.closest('[data-set]');
    if (setBtn) {
      var sg = setBtn.closest('.seg');
      if (sg && sg.hasAttribute('data-global')) setMode(setBtn.dataset.set);
      else { var a = setBtn.closest('article[data-id]'); if (a) applyCardMode(a, setBtn.dataset.set); }
      return;
    }
    var sw = t.closest('[data-switch]');
    if (sw) { var art = sw.closest('article[data-id]'); if (art) applyCardMode(art, sw.dataset.switch); return; }

    var chip = t.closest('[data-chip]');
    if (chip) {
      var box = chip.closest('[data-filters]'), name = box.dataset.filters;
      view[name].cat = chip.dataset.chip === 'all' ? null : parseInt(chip.dataset.chip, 10);
      renderFilters(box);
      document.querySelectorAll('[data-list="' + name + '"]').forEach(renderList);
      return;
    }
    var open = t.closest('[data-open]');
    if (open) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      var card = open.closest('article[data-id]');
      openTrip(open.dataset.open, card ? card.dataset.m : mode);
    }
  });
  document.addEventListener('change', function (e) {
    var sel = e.target.closest && e.target.closest('[data-sort]');
    if (!sel) return;
    var name = sel.dataset.sort;
    view[name].sort = sel.value;
    document.querySelectorAll('[data-list="' + name + '"]').forEach(renderList);
  });

  // ── newsletter (Netlify Forms) ──
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.parentElement.querySelector('.newsletter-status');
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.textContent = 'Subscribing…'; btn.disabled = true;
      status.className = 'newsletter-status mt-3 text-sm text-slate2'; status.textContent = '';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error('bad status');
          form.reset();
          status.className = 'newsletter-status mt-3 text-sm font-semibold text-brand';
          status.textContent = 'You\'re on the list. Watch your inbox for Morocco travel tips and offers.';
        })
        .catch(function () {
          status.className = 'newsletter-status mt-3 text-sm font-semibold text-red-700';
          status.textContent = 'We couldn\'t subscribe you. Try again, or email fexcursions@gmail.com.';
        })
        .finally(function () { btn.textContent = label; btn.disabled = false; });
    });
  });

  // ── go ──
  function applyCatalogAdditions(additions) {
    var typeLists = { excursion: 'excursions', desert_tour: 'tours', activity: 'activities' };
    (additions || []).forEach(function (item) {
      var list = typeLists[item.type];
      if (list && D[item.key] && LISTS[list].indexOf(item.key) === -1) LISTS[list].push(item.key);
    });
    renderAll();
  }
  window.addEventListener('fe:catalog-ready', function (event) {
    applyCatalogAdditions(event.detail && event.detail.additions);
  });
  if (window.FE_CATALOG_READY) window.FE_CATALOG_READY.then(function (ready) {
    if (ready) applyCatalogAdditions(window.FE_CATALOG_ADDITIONS);
  });

  renderAll();
  window.addEventListener('fe:currency', function () {
    document.querySelectorAll('[data-list]').forEach(renderList);
  });
  // Deep link support: page.html#ourika → trip detail page
  var hash = decodeURIComponent(location.hash.slice(1));
  if (D[hash] && location.pathname.indexOf('trip.html') === -1 && !window.FE_TRIP_ID) {
    openTrip(hash, mode);
  }
})();
/* fe-phase1 */
