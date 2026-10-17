// Funny Excursions — listings, flexible Private/Group choice, booking panel, newsletter.
(function () {
  'use strict';

  var D = window.destData || {};
  var WA = '212632902094';

  // Order of trips per page
  var LISTS = {
    excursions: ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', 'agafay'],
    tours: ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5'],
    activities: ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute'],
  };
  // Filter chips (edit freely)
  var CATS = {
    excursions: [
      ['Mountains & kasbahs', ['ourika', 'troisvallees', 'imlil', 'aitbenhaddou']],
      ['Coast & cities', ['essaouira', 'agadir']],
      ['Nature & desert', ['ouzoud', 'safran', 'agafay']],
    ],
    activities: [
      ['City & culture', ['citytour', 'historictour', 'fantasia']],
      ['Riding & desert', ['camelride', 'horseback', 'agafaycombo', 'agafaylunch']],
      ['Adventure & air', ['quad', 'buggy', 'parachute', 'balloon']],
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
  var num = function (p) { return parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0; };
  var sym = function (p) { return String(p).replace(/[0-9.,\s]/g, '') || '$'; };
  var money = function (n, sample) { return sym(sample) + Math.round(n); };
  // Display helpers: convert the stored USD price to the visitor's currency
  var FE = window.FE_CURRENCY;
  var fmt = function (p) { return FE ? FE.price(num(p)) : p; };
  var fmtDiff = function (a, b) { return FE ? FE.diff(num(a), num(b)) : money(num(a) - num(b), a); };
  var hasGroup = function (d) { return !!d.groupPrice; };
  var saving = function (d) { return hasGroup(d) ? num(d.price) - num(d.groupPrice) : 0; };
  var discount = function (d) { return d.oldPrice ? Math.round((1 - num(d.price) / num(d.oldPrice)) * 100) : 0; };
  var unit = function (d, type) { return num(type === 'group' ? d.groupPrice : d.price); };
  var safeMode = function (d, m) { return m === 'group' && hasGroup(d) ? 'group' : 'private'; };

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

  // Price for the current mode + a one-tap hint to switch
  function priceBlock(d, opts) {
    opts = opts || {};
    var big = opts.big || 'text-3xl';
    var dark = opts.dark;
    var muted = dark ? 'text-white/65' : 'text-slate2';
    var hint = dark ? 'text-sun' : 'text-brand';
    var diff = saving(d);
    var priv = '<div class="p-private"><p class="font-display ' + big + ' font-bold leading-none">' + esc(fmt(d.price)) +
      (d.oldPrice ? '<del class="ml-2 text-sm font-normal ' + muted + '">' + esc(fmt(d.oldPrice)) + '</del>' : '') + '</p>' +
      '<p class="mt-1 text-xs ' + muted + '">per person</p>';
    if (hasGroup(d) && !opts.noHint) {
      priv += '<button type="button" data-switch="group" class="mt-1 text-left text-xs font-semibold ' + hint + ' underline underline-offset-2">' +
        (diff > 0 ? 'Join a group and save ' + fmtDiff(d.price, d.groupPrice) : 'Or join a group for ' + esc(fmt(d.groupPrice))) + '</button>';
    } else if (!hasGroup(d)) {
      priv += '<p class="mt-1 text-xs font-semibold ' + muted + '">Private trips only</p>';
    }
    priv += '</div>';
    var grp = '';
    if (hasGroup(d)) {
      grp = '<div class="p-group"><p class="font-display ' + big + ' font-bold leading-none">' + esc(fmt(d.groupPrice)) + '</p>' +
        '<p class="mt-1 text-xs ' + muted + '">per person</p>' +
        (opts.noHint ? '' : '<button type="button" data-switch="private" class="mt-1 text-left text-xs font-semibold ' + hint + ' underline underline-offset-2">Prefer it private? ' + esc(fmt(d.price)) + '</button>') + '</div>';
    }
    return priv + grp;
  }

  var ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  function goBtn(id, d) {
    return '<button type="button" data-open="' + id + '" class="go grid h-11 w-11 shrink-0 place-items-center rounded-full" tabindex="-1" aria-hidden="true">' + ARROW + '</button>';
  }
  function titleBtn(id, d, cls, light) {
    return '<button type="button" data-open="' + id + '" class="text-left after:absolute after:inset-0 after:content-[\'\'] ' + (cls || '') + '">' + esc(d.title) + '</button>';
  }
  var ringCls = 'ring-1 ring-line transition-shadow hover:ring-brand/40 focus-within:ring-2 focus-within:ring-ink';

  var VARIANTS = {
    // Vertical card: day trips & activities
    card: function (id, d, m) {
      m = safeMode(d, m);
      var disc = discount(d);
      return '<article class="relative flex flex-col overflow-hidden rounded-3xl bg-white ' + ringCls + '" data-id="' + id + '" data-m="' + m + '">' +
        '<div class="relative aspect-[4/3] overflow-hidden bg-mist">' + image(d, 'h-full w-full object-cover') +
          (disc > 0 ? '<span class="p-private absolute left-3 top-3 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">-' + disc + '%</span>' : '') +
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
    var ids = (el.dataset.ids ? el.dataset.ids.split(',') : LISTS[name] || []).filter(function (id) { return D[id]; });
    var v = view[name];
    if (v && v.cat !== undefined && v.cat !== null) {
      var group = (CATS[name] || [])[v.cat];
      if (group) ids = ids.filter(function (id) { return group[1].indexOf(id) > -1; });
    }
    if (v && v.sort === 'price') {
      ids = ids.slice().sort(function (a, b) {
        return unit(D[a], safeMode(D[a], cardMode[a] || mode)) - unit(D[b], safeMode(D[b], cardMode[b] || mode));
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

  // ── Booking modal ──
  var I = function (p, c) { return '<svg class="' + (c || 'h-4 w-4') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  var ICON_CLOCK = I('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>');
  var ICON_PIN = I('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>');
  var ICON_CHECK = '<svg class="mt-1 h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON_DASH = '<svg class="mt-1 h-4 w-4 shrink-0 text-slate2/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14"/></svg>';
  var ICON_STAR = '<svg class="mt-1.5 h-2.5 w-2.5 shrink-0 text-sun" viewBox="0 0 10 10" fill="currentColor"><path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5 3.6 3.6Z"/></svg>';
  var ICON_WA = '<svg class="h-4 w-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  function list(items, icon, extra) {
    return '<ul class="mt-3 space-y-2.5 text-[15px] leading-snug ' + (extra || 'text-ink/85') + '">' +
      items.map(function (t) { return '<li class="flex gap-2.5">' + icon + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>';
  }

  function optTile(type, d) {
    if (type === 'group' && !hasGroup(d)) {
      return '<div class="rounded-2xl border-2 border-dashed border-line p-3 text-sm text-slate2"><p class="font-semibold text-ink">Group</p><p class="mt-1">Not offered for this trip.</p></div>';
    }
    var price = type === 'group' ? d.groupPrice : d.price;
    var save = type === 'group' && saving(d) > 0 ? '<span class="mt-1 inline-block rounded-full bg-sun px-2 py-0.5 text-xs font-bold text-ink">Save ' + money(saving(d), d.price) + ' each</span>' : '';
    return '<button type="button" class="mode-tile compact" data-opt="' + type + '" data-v="' + type + '" aria-pressed="false">' +
      '<span class="t">' + MODES[type].label + '</span>' +
      '<span class="font-display text-xl font-bold text-ink">' + esc(price) + '<span class="font-sans text-xs font-normal text-slate2"> per person</span></span>' +
      '<span class="d max-sm:hidden">' + MODES[type].blurb + '</span>' + save + '</button>';
  }

  function modalHTML(id, d) {
    var cap = 'inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5';
    return '<div class="max-h-[94dvh] overflow-y-auto" id="modalScroll">' +
      '<div class="h-52 overflow-hidden bg-mist sm:h-72">' + image(d, 'h-full w-full object-cover', false) + '</div>' +
      '<div class="p-6 sm:p-8">' +
        '<div class="flex flex-wrap gap-2 text-sm text-ink"><span class="' + cap + '">' + ICON_CLOCK + esc(d.duration) + '</span><span class="' + cap + '">' + ICON_PIN + esc(d.distance) + '</span></div>' +
        '<h2 id="modalTitle" class="mt-4 font-display text-3xl font-bold leading-tight tracking-tight">' + esc(d.title) + '</h2>' +
        '<p class="mt-3 max-w-prose leading-relaxed text-slate2">' + esc(d.description) + '</p>' +
        '<div class="mt-8 grid gap-8 sm:grid-cols-2">' +
          '<section><h3 class="font-display text-lg font-semibold">Highlights</h3>' + list(d.highlights, ICON_STAR) + '</section>' +
          '<section><h3 class="font-display text-lg font-semibold">What\'s included</h3>' + list(d.includes, ICON_CHECK) +
            '<h3 class="mt-6 font-display text-lg font-semibold">Not included</h3>' + list(d.notIncluded, ICON_DASH, 'text-slate2') + '</section>' +
        '</div>' +
      '</div>' +
      // sticky booking panel
      '<div id="bookPanel" class="sticky bottom-0 border-t border-line bg-white p-4 shadow-[0_-8px_24px_rgba(0,0,0,.07)] sm:px-8" data-m="private">' +
        '<div class="grid grid-cols-2 gap-3">' + optTile('private', d) + optTile('group', d) + '</div>' +
        '<div class="mt-3 flex flex-wrap items-center gap-3">' +
          '<div class="flex items-center rounded-full ring-1 ring-line">' +
            '<button type="button" data-people="-1" class="grid h-10 w-10 place-items-center rounded-full text-lg font-semibold hover:bg-mist" aria-label="Fewer travelers">&minus;</button>' +
            '<span class="min-w-[5.5rem] text-center text-sm font-semibold"><output id="pCount">2</output> <span id="pLabel">travelers</span></span>' +
            '<button type="button" data-people="1" class="grid h-10 w-10 place-items-center rounded-full text-lg font-semibold hover:bg-mist" aria-label="More travelers">+</button>' +
          '</div>' +
          '<label class="flex items-center gap-2 rounded-full px-4 py-2 text-sm ring-1 ring-line"><span class="text-slate2">Date</span><input type="date" id="bDate" class="min-w-0"></label>' +
          '<div class="ml-auto text-right"><p class="text-xs text-slate2" id="bNote">Estimated total</p><p class="font-display text-2xl font-bold leading-none"><del id="bOld" class="mr-1.5 text-sm font-normal text-slate2"></del><span id="bTotal"></span></p></div>' +
        '</div>' +
        '<div class="mt-3 grid gap-2 sm:grid-cols-2">' +
          '<a id="bWa" href="#" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ring-2 ring-ink/15 hover:bg-mist">' + ICON_WA + 'Book on WhatsApp</a>' +
          '<a id="bReq" href="#" class="cta-mode rounded-full px-6 py-3 text-center text-sm font-semibold">Request this trip</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  var st = null; // booking state
  function today() {
    var t = new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }
  function updateBooking() {
    var d = D[st.id];
    var panel = document.getElementById('bookPanel');
    if (!panel) return;
    panel.dataset.m = st.type;
    panel.querySelectorAll('[data-opt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.opt === st.type)); });
    document.getElementById('pCount').textContent = st.people;
    document.getElementById('pLabel').textContent = st.people === 1 ? 'traveler' : 'travelers';
    var total = unit(d, st.type) * st.people;
    document.getElementById('bTotal').textContent = money(total, d.price);
    var old = document.getElementById('bOld');
    old.textContent = st.type === 'private' && d.oldPrice ? money(num(d.oldPrice) * st.people, d.price) : '';
    var label = MODES[st.type].label.toLowerCase();
    var when = st.date ? ' on ' + st.date : '';
    var msg = 'Hi! I\'d like to book "' + d.title + '" as a ' + label + ' trip for ' + st.people + ' ' + (st.people === 1 ? 'traveler' : 'travelers') + when + '. Estimated total: ' + money(total, d.price) + '.';
    document.getElementById('bWa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    document.getElementById('bReq').href = 'contact.html?trip=' + encodeURIComponent(st.id) + '&type=' + st.type + '&people=' + st.people + (st.date ? '&date=' + st.date : '') + '&title=' + encodeURIComponent(d.title);
    document.getElementById('bReq').textContent = st.type === 'group' ? 'Request a group seat' : 'Request private trip';
  }

  var dialog = document.getElementById('tripModal');
  // Navigate to the single dynamic product page (trip.html?id=…)
  function openTrip(id, type) {
    var d = D[id];
    if (!d) return;
    var m = safeMode(d, type || mode);
    var url = 'trip.html?id=' + encodeURIComponent(id) + '&type=' + encodeURIComponent(m);
    location.href = url;
  }
  // Keep modal wiring in case a page still uses it; primary flow is the detail page
  if (dialog) {
    dialog.addEventListener('close', function () { document.body.classList.remove('modal-open'); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    var closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('input', function (e) {
      if (e.target.id === 'bDate' && st) { st.date = e.target.value; updateBooking(); }
    });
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
    var op = t.closest('[data-opt]');
    if (op && st) {
      st.type = op.dataset.opt; updateBooking();
      document.querySelectorAll('article[data-id="' + st.id + '"]').forEach(function (a) { applyCardMode(a, st.type); });
      return;
    }
    var pp = t.closest('[data-people]');
    if (pp && st) {
      st.people = Math.min(20, Math.max(2, st.people + parseInt(pp.dataset.people, 10)));
      people = st.people;
      try { localStorage.setItem('fe_people', String(people)); } catch (er) {}
      updateBooking();
      return;
    }
    var open = t.closest('[data-open]');
    if (open) {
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
  renderAll();
  window.addEventListener('fe:currency', function () {
    document.querySelectorAll('[data-list]').forEach(renderList);
  });
  // Deep link support: page.html#ourika → trip detail page
  var hash = decodeURIComponent(location.hash.slice(1));
  if (D[hash] && location.pathname.indexOf('trip.html') === -1) {
    openTrip(hash, mode);
  }
})();
