// Single dynamic product page — trip.html?id=essaouira&type=group&people=2&date=2026-12-01
// Renders the full details with the booking ticket next to them. No per-product HTML files.
(function () {
  'use strict';

  const D = window.destData || {};
  const WA = '212632902094';
  const SITE = 'https://funny-excursions.com/';

  const MODES = {
    private: { label: 'Private', blurb: 'Your own vehicle and driver-guide. You set the pace.' },
    group: { label: 'Group', blurb: 'Share the trip with other travelers and pay less.' },
  };

  // Same order as the listing pages (used for breadcrumbs and "more trips")
  const LISTS = {
    excursions: ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', 'agafay'],
    tours: ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5'],
    activities: ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute'],
  };
  const CATS = {
    excursions: { name: 'Excursions', href: 'excursions.html' },
    tours: { name: 'Desert tours', href: 'desert-tours.html' },
    activities: { name: 'Activities', href: 'activities.html' },
  };

  // ── helpers ──
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (p) => parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0;
  const sym = (p) => String(p).replace(/[0-9.,\s]/g, '') || '$';
  const money = (n, sample) => sym(sample) + Math.round(n);
  const hasGroup = (d) => !!d.groupPrice;
  const saving = (d) => (hasGroup(d) ? num(d.price) - num(d.groupPrice) : 0);
  const unit = (d, type) => num(type === 'group' ? d.groupPrice : d.price);
  const safeMode = (d, m) => (m === 'group' && hasGroup(d) ? 'group' : 'private');
  const discount = (d) => (d.oldPrice ? Math.round((1 - num(d.price) / num(d.oldPrice)) * 100) : 0);
  const plural = (n) => (n === 1 ? 'traveler' : 'travelers');
  // "2 adults" / "2 adults and 1 child"
  const who = (a, c) => `${a} ${a === 1 ? 'adult' : 'adults'}` + (c > 0 ? ` and ${c} ${c === 1 ? 'child' : 'children'}` : '');
  // Every trip, activity and tour needs at least 2 travelers
  const MIN_PEOPLE = 2, MAX_PEOPLE = 20;
  const clampPeople = (n) => Math.min(MAX_PEOPLE, Math.max(MIN_PEOPLE, n || MIN_PEOPLE));
  const today = () => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  };
  const categoryOf = (id) => {
    for (const key in LISTS) if (LISTS[key].indexOf(id) > -1) return Object.assign({ key }, CATS[key]);
    return { key: 'excursions', name: 'Trips', href: 'index.html' };
  };
  const readStore = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const writeStore = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  // Prices are stored in US dollars; show them in the visitor's currency (currency.js)
  const FE = window.FE_CURRENCY || {
    code: 'USD', isBase: true,
    toLocal: (u) => Math.round(u), format: (n) => '$' + Math.round(n), price: (u) => '$' + Math.round(u),
    diff: (a, b) => '$' + Math.round(a - b), usd: (n) => '$' + Math.round(n),
  };
  const fmt = (p) => FE.price(num(p));
  let animate = true; // entrance animation plays once, not again when only the currency changes
  const tripUrl = (id, type) => `trip.html?id=${encodeURIComponent(id)}&type=${type}`;

  // ── icons ──
  const ic = (paths, cls) => `<svg class="${cls || 'h-5 w-5'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const ICON = {
    clock: ic('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    pin: ic('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
    cal: ic('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    users: ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    share: ic('<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/>', 'h-4 w-4'),
    check: ic('<path d="M20 6 9 17l-5-5"/>', 'h-3.5 w-3.5').replace('stroke-width="2"', 'stroke-width="3.2"'),
    dash: ic('<path d="M6 12h12"/>', 'h-3.5 w-3.5').replace('stroke-width="2"', 'stroke-width="3"'),
    star: '<svg class="h-4 w-4" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5 3.6 3.6Z"/></svg>',
    wa: '<svg class="h-5 w-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
  };

  // Sun rays from the logo, used quietly behind the title
  const sun = (() => {
    let rays = '';
    for (let i = 0; i < 16; i++) {
      const a = (i * 22.5 * Math.PI) / 180, r1 = 96, r2 = i % 2 === 0 ? 140 : 122;
      rays += `<line x1="${(200 + r1 * Math.cos(a)).toFixed(1)}" y1="${(200 + r1 * Math.sin(a)).toFixed(1)}" x2="${(200 + r2 * Math.cos(a)).toFixed(1)}" y2="${(200 + r2 * Math.sin(a)).toFixed(1)}"/>`;
    }
    return `<svg viewBox="0 0 400 400" class="pointer-events-none absolute -right-20 -top-24 hidden w-72 opacity-90 sm:block lg:right-8 lg:w-80" aria-hidden="true"><g stroke="#F8B810" stroke-width="13" stroke-linecap="round">${rays}</g><circle cx="200" cy="200" r="74" fill="#F8B810"/></svg>`;
  })();

  // If a local image is missing, use the WordPress copy (app.js does the same; the "tried" flag prevents a double swap)
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.fallback && !t.dataset.tried) { t.dataset.tried = '1'; t.src = t.dataset.fallback; }
  }, true);

  // ── state ──
  const params = new URLSearchParams(location.search);
  const st = { id: '', type: 'private', people: 2, children: 0, date: '' }; // people = adults
  const root = document.getElementById('trip-root');

  // ── building blocks ──
  const img = (d, cls, eager) =>
    `<img src="${esc(d.image)}" data-fallback="${esc(d.wpFallback || '')}" alt="${esc(d.title)}" class="${cls}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

  function tile(type, d) {
    if (type === 'group' && !hasGroup(d)) {
      return `<div class="rounded-2xl border-2 border-dashed border-line p-4 text-sm text-slate2"><p class="font-semibold text-ink">Group</p><p class="mt-1">Not offered for this trip.</p></div>`;
    }
    const price = type === 'group' ? d.groupPrice : d.price;
    const old = type === 'private' && d.oldPrice ? `<del class="ml-1.5 font-sans text-sm font-normal text-slate2">${esc(fmt(d.oldPrice))}</del>` : '';
    const save = type === 'group' && saving(d) > 0 ? `<span class="mt-1.5 inline-block rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-ink">Save ${FE.diff(num(d.price), num(d.groupPrice))} each</span>` : '';
    return `<button type="button" class="mode-tile compact" data-opt="${type}" data-v="${type}" aria-pressed="${st.type === type}">
      <span class="t">${MODES[type].label}</span>
      <span class="font-display text-2xl font-bold leading-none text-ink">${esc(fmt(price))}${old}</span>
      <span class="text-xs text-slate2">per person</span>${save}</button>`;
  }

  function ticket(d) {
    return `<div id="book" class="ticket ${animate ? 'rise' : ''} scroll-mt-24" style="--d:.15s" role="region" aria-label="Book this trip">
      <div class="ticket-top bg-white p-6 pb-8 sm:p-7 sm:pb-9">
        <h2 class="font-display text-2xl font-bold tracking-tight">Book this trip</h2>
        <p class="mt-1 text-sm text-slate2" id="travelStyleLabel">${hasGroup(d) ? 'How do you want to travel?' : 'This trip runs as a private trip.'}</p>
        <div class="mt-4 grid ${hasGroup(d) ? 'grid-cols-2' : 'grid-cols-1'} gap-3" role="group" aria-labelledby="travelStyleLabel">${tile('private', d)}${hasGroup(d) ? tile('group', d) : ''}</div>
        <p class="mt-3 min-h-[2.5rem] text-sm leading-snug text-slate2"><span class="p-private">${MODES.private.blurb}</span><span class="p-group">${MODES.group.blurb}</span></p>

        <div class="mt-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 ring-1 ring-line">
          <span><span class="block text-sm font-semibold">Adults</span><span class="block text-xs text-slate2">Minimum ${MIN_PEOPLE}</span></span>
          <span class="flex items-center gap-1">
            <button type="button" data-people="-1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="Fewer adults">&minus;</button>
            <output id="pCount" class="min-w-[2.25rem] text-center text-lg font-bold" aria-live="polite">${st.people}</output>
            <button type="button" data-people="1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="More adults">+</button>
          </span>
        </div>
        <div class="mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 ring-1 ring-line">
          <span><span class="block text-sm font-semibold">Children</span><span class="block text-xs text-slate2">Optional</span></span>
          <span class="flex items-center gap-1">
            <button type="button" data-kids="-1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="Fewer children">&minus;</button>
            <output id="kCount" class="min-w-[2.25rem] text-center text-lg font-bold" aria-live="polite">${st.children}</output>
            <button type="button" data-kids="1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="More children">+</button>
          </span>
        </div>
        <label class="mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 ring-line focus-within:ring-2 focus-within:ring-ink">
          <span class="text-sm font-semibold">Date</span>
          <input type="date" id="bDate" class="min-w-0 text-right" min="${today()}" value="${esc(st.date)}">
        </label>
      </div>

      <div class="ticket-bottom bg-mist p-6 pt-8 sm:p-7 sm:pt-9">
        <div class="flex items-end justify-between gap-4">
          <div><p class="text-sm text-slate2">Estimated total</p><p id="bBreak" class="mt-0.5 text-sm font-medium"></p></div>
          <p class="font-display text-4xl font-bold leading-none" aria-live="polite"><del id="bOld" class="mr-2 text-base font-normal text-slate2"></del><span id="bTotal"></span></p>
        </div>
        <p id="kidsNote" hidden class="mt-3 text-xs leading-relaxed text-slate2">The total above is for adults. We confirm children's prices with you.</p>
        <button type="button" id="bReq" class="cta-mode mt-5 block w-full rounded-full px-6 py-4 text-center font-semibold">Book private trip</button>
        <a id="bWa" href="#" target="_blank" rel="noopener" class="mt-3 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-center font-semibold ring-2 ring-ink/10 transition-colors hover:ring-ink/30">${ICON.wa} Book on WhatsApp</a>
        <p id="curNote" hidden class="mt-4 text-center text-xs leading-relaxed text-slate2">Prices are converted from US dollars at an approximate rate. We confirm the final amount with you.</p>
        <p class="mt-4 text-center text-xs leading-relaxed text-slate2">No payment online. We confirm details with you first.</p>
      </div>
    </div>`;
  }

  function facts(d) {
    const rows = [
      [ICON.clock, 'Duration', d.duration],
      [ICON.pin, 'Getting there', d.distance],
      [ICON.cal, 'Departures', /every day/i.test(d.tag || '') ? 'Every day' : 'Ask us for dates'],
      [ICON.users, 'Travel style', hasGroup(d) ? 'Private or group' : 'Private only'],
    ];
    return `<dl class="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 rounded-2xl bg-mist p-5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-line sm:p-0">${rows.map((r) =>
      `<div class="flex items-start gap-3 sm:px-5 sm:py-5"><span class="mt-0.5 text-brand">${r[0]}</span><div><dt class="text-xs text-slate2">${r[1]}</dt><dd class="mt-0.5 font-semibold leading-snug">${esc(r[2])}</dd></div></div>`).join('')}</dl>`;
  }

  const included = (items) => items.map((t) =>
    `<li class="flex gap-3"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun text-ink">${ICON.check}</span><span>${esc(t)}</span></li>`).join('');
  const notIncluded = (items) => items.map((t) =>
    `<li class="flex gap-3 text-slate2"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-slate2">${ICON.dash}</span><span>${esc(t)}</span></li>`).join('');

  function relatedCards(id, cat) {
    const arr = LISTS[cat.key] || [];
    const i = arr.indexOf(id);
    const ids = [];
    for (let k = 1; k <= 3 && arr.length > 3; k++) ids.push(arr[(i + k) % arr.length]);
    return ids.filter((r) => D[r]).map((r) => {
      const x = D[r];
      return `<a href="${tripUrl(r, st.type)}" data-rel="${r}" class="group block overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow hover:ring-brand/40">
        <div class="aspect-[4/3] overflow-hidden bg-mist">${img(x, 'h-full w-full object-cover')}</div>
        <div class="p-5">
          <p class="text-sm text-slate2">${esc(x.duration)}</p>
          <h3 class="mt-1 font-display text-lg font-semibold leading-snug">${esc(x.title)}</h3>
          <p class="mt-3 flex items-baseline gap-2"><span class="p-private font-display text-2xl font-bold">${esc(fmt(x.price))}</span><span class="p-group font-display text-2xl font-bold">${esc(fmt(x.groupPrice || x.price))}</span><span class="text-xs text-slate2">per person</span></p>
        </div></a>`;
    }).join('');
  }

  // ── booking math + links (also keeps the phone bar and URL in sync) ──
  function updateBooking() {
    const d = D[st.id];
    if (!d) return;
    root.dataset.m = st.type;
    root.querySelectorAll('[data-opt]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opt === st.type)));
    document.getElementById('pCount').textContent = st.people;
    document.getElementById('kCount').textContent = st.children;
    root.querySelector('[data-kids="-1"]').disabled = st.children <= 0;
    root.querySelector('[data-kids="1"]').disabled = st.children >= MAX_PEOPLE;
    document.getElementById('kidsNote').hidden = st.children === 0;
    root.querySelector('[data-people="-1"]').disabled = st.people <= MIN_PEOPLE;
    root.querySelector('[data-people="1"]').disabled = st.people >= MAX_PEOPLE;

    const u = FE.toLocal(unit(d, st.type)), total = u * st.people; // local-currency numbers
    const usdTotal = unit(d, st.type) * st.people;
    document.getElementById('bBreak').textContent = `${FE.format(u)} × ${st.people} adults`;
    document.getElementById('bTotal').textContent = FE.format(total);
    document.getElementById('bOld').textContent = st.type === 'private' && d.oldPrice ? FE.format(FE.toLocal(num(d.oldPrice)) * st.people) : '';

    const label = MODES[st.type].label.toLowerCase();
    const msg = `Hi! I'd like to book "${d.title}" as a ${label} trip for ${who(st.people, st.children)}${st.date ? ' on ' + st.date : ''}. Estimated total (adults): ${FE.format(total)}${FE.isBase ? '' : ' (about ' + FE.usd(usdTotal) + ' USD)'}.`;
    document.getElementById('bWa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    document.getElementById('bReq').textContent = st.type === 'group' ? 'Book a group seat' : 'Book private trip';

    const barPrice = document.getElementById('barPrice');
    if (barPrice) {
      barPrice.textContent = FE.format(u);
      document.getElementById('barLabel').textContent = `${label} price per person`;
    }
    const note = document.getElementById('curNote');
    if (note) note.hidden = FE.isBase;
    root.querySelectorAll('[data-rel]').forEach((a) => { a.href = tripUrl(a.dataset.rel, st.type); });
    // keep the choices in the address bar, so a reload or a shared link keeps them
    const dateInput = document.getElementById('bDate');
    if (dateInput && dateInput.value !== st.date) dateInput.value = st.date;
    try {
      const url = new URL(location.href), sp = url.searchParams;
      sp.set('type', st.type); sp.set('people', st.people);
      if (st.children) sp.set('children', st.children); else sp.delete('children');
      if (st.date) sp.set('date', st.date); else sp.delete('date');
      history.replaceState(history.state, '', url);
    } catch (e) {}
  }

  // Everything the booking form (booking.js) needs, in the visitor's currency
  function bookingDetail() {
    const d = D[st.id];
    const unitUsd = unit(d, st.type);
    const total = FE.format(FE.toLocal(unitUsd) * st.people);
    return {
      id: st.id, title: d.title, type: st.type, adults: st.people, children: st.children, date: st.date,
      totalText: total,
      unitText: FE.format(FE.toLocal(unitUsd)),
      image: d.image, fallback: d.wpFallback || '',
      totalFull: FE.isBase ? total : `${total} (about ${FE.usd(unitUsd * st.people)} USD)`,
      converted: !FE.isBase,
      whoText: who(st.people, st.children),
      pageUrl: location.origin + location.pathname.replace(/[^/]*$/, '') + 'trip.html?id=' + encodeURIComponent(st.id),
    };
  }

  // ── Checkout: it happens on THIS page. The trip view is swapped for a checkout view, like a store ──
  let checkoutOpen = false, pushed = false, savedY = 0;
  function ensureViews() {
    if (!document.getElementById('tripView')) root.innerHTML = '<div id="tripView"></div><div id="checkoutView" hidden></div>';
  }
  function showCheckout(push) {
    if (!window.FE_BOOKING || !window.FE_BOOKING.begin) { // booking.js missing: fall back to the contact page
      location.href = `contact.html?trip=${encodeURIComponent(st.id)}&type=${st.type}&people=${st.people}${st.date ? '&date=' + st.date : ''}`;
      return;
    }
    ensureViews();
    if (!checkoutOpen) savedY = window.scrollY;
    window.FE_BOOKING.begin(document.getElementById('checkoutView'), bookingDetail, (iso) => { st.date = iso; updateBooking(); });
    checkoutOpen = true;
    document.getElementById('tripView').hidden = true;
    document.getElementById('checkoutView').hidden = false;
    document.body.classList.remove('has-bar');
    document.title = `Complete your booking | ${D[st.id].title} | Funny Excursions`;
    if (push && location.hash !== '#checkout') {
      try { history.pushState({ fe: 'checkout' }, '', location.pathname + location.search + '#checkout'); pushed = true; } catch (e) {}
    }
    window.scrollTo(0, 0);
    window.FE_BOOKING.focusHeading();
  }
  function showTrip() {
    checkoutOpen = false;
    document.getElementById('tripView').hidden = false;
    document.getElementById('checkoutView').hidden = true;
    document.body.classList.add('has-bar');
    document.title = `${D[st.id].title} | Funny Excursions`;
    updateBooking(); // the ticket shows any date picked in the checkout
    window.scrollTo(0, savedY);
  }
  function leaveCheckout() {
    if (pushed) { pushed = false; history.back(); } // the browser's Back button and our link do the same thing
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} showTrip(); }
  }
  window.addEventListener('popstate', () => {
    if (!st.id) return;
    if (location.hash === '#checkout') showCheckout(false);
    else if (checkoutOpen) { pushed = false; showTrip(); }
  });

  // ── SEO: title, description, social tags, structured data ──
  function setMeta(id, d, cat) {
    document.title = `${d.title} | Funny Excursions`;
    const desc = d.description.length > 155 ? d.description.slice(0, 154).replace(/\s+\S*$/, '') + '…' : d.description;
    const set = (sel, attr, val, make) => {
      let el = document.querySelector(sel);
      if (!el && make) { el = document.createElement(make.tag); Object.keys(make.attrs).forEach((k) => el.setAttribute(k, make.attrs[k])); document.head.appendChild(el); }
      if (el) el.setAttribute(attr, val);
    };
    const url = `${SITE}trip.html?id=${encodeURIComponent(id)}`;
    set('meta[name="description"]', 'content', desc);
    set('meta[property="og:title"]', 'content', document.title);
    set('meta[property="og:description"]', 'content', desc);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:image"]', 'content', SITE + d.image, { tag: 'meta', attrs: { property: 'og:image' } });
    set('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });

    const cur = sym(d.price) === '€' ? 'EUR' : 'USD';
    const offer = (name, price) => ({ '@type': 'Offer', name, price: String(num(price)), priceCurrency: cur, availability: 'https://schema.org/InStock', url, eligibleQuantity: { '@type': 'QuantitativeValue', minValue: MIN_PEOPLE } });
    const ld = [{
      '@context': 'https://schema.org', '@type': 'TouristTrip', name: d.title, description: d.description, image: SITE + d.image,
      touristType: hasGroup(d) ? ['Private', 'Group'] : ['Private'],
      provider: { '@type': 'TravelAgency', name: 'Funny Excursions', url: SITE, telephone: '+212632902094' },
      offers: [offer('Private', d.price)].concat(hasGroup(d) ? [offer('Group', d.groupPrice)] : []),
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: cat.name, item: SITE + cat.href },
        { '@type': 'ListItem', position: 3, name: d.title },
      ],
    }];
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  // ── pages ──
  function renderNotFound() {
    root.innerHTML = `<div class="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 class="font-display text-4xl font-bold tracking-tight">We couldn't find that trip</h1>
      <p class="mt-3 text-lg text-slate2">The link may be incomplete. Pick a trip from one of our lists.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="excursions.html" class="rounded-full bg-brand px-7 py-3.5 font-semibold text-white hover:bg-brand-600">Day trips</a>
        <a href="desert-tours.html" class="rounded-full bg-sun px-7 py-3.5 font-semibold text-ink hover:bg-sun-600">Desert tours</a>
        <a href="activities.html" class="rounded-full px-7 py-3.5 font-semibold ring-2 ring-ink/15 hover:bg-mist">Activities</a>
      </div></div>`;
  }

  function render(id, keep) {
    const d = D[id];
    if (!d) { renderNotFound(); return; }
    const cat = categoryOf(id);

    if (!keep) {
      st.id = id;
      st.type = safeMode(d, params.get('type') || (readStore('fe_mode') === 'group' ? 'group' : 'private'));
      st.people = clampPeople(parseInt(params.get('people'), 10) || parseInt(readStore('fe_people'), 10));
      st.date = params.get('date') || '';
      st.children = Math.min(MAX_PEOPLE, Math.max(0, parseInt(params.get('children'), 10) || 0));
      setMeta(id, d, cat);
    }
    const scrollY = window.scrollY;

    const disc = discount(d);
    root.dataset.m = st.type;
    ensureViews();
    document.getElementById('tripView').innerHTML = `
      <section class="relative overflow-hidden bg-white">
        ${sun}
        <div class="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
          <nav aria-label="Breadcrumb" class="text-sm text-slate2"><a href="index.html" class="hover:underline">Home</a> / <a href="${cat.href}" class="hover:underline">${esc(cat.name)}</a></nav>
          <div class="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <h1 class="max-w-4xl text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">${esc(d.title)}</h1>
            <button type="button" id="shareBtn" class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-line transition-colors hover:ring-ink">${ICON.share}<span id="shareLabel">Share</span></button>
          </div>
        </div>
      </section>

      <section class="bg-white">
        <div class="mx-auto grid max-w-7xl items-start gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24 lg:pt-8">
          <div class="lg:col-span-7">
            <div class="${animate ? 'rise' : ''} relative overflow-hidden rounded-3xl bg-mist">
              ${img(d, 'aspect-[16/10] w-full object-cover', true)}
              ${disc > 0 ? `<span class="p-private absolute left-4 top-4 rounded-full bg-sun px-3.5 py-1.5 text-sm font-bold text-ink">-${disc}%</span>` : ''}
            </div>
            ${facts(d)}

            <section class="mt-12" aria-labelledby="about-h">
              <h2 id="about-h" class="font-display text-2xl font-bold tracking-tight">About this trip</h2>
              <p class="mt-4 max-w-[66ch] text-lg leading-relaxed text-ink/80">${esc(d.description)}</p>
            </section>

            <section class="mt-12" aria-labelledby="hl-h">
              <h2 id="hl-h" class="font-display text-2xl font-bold tracking-tight">Highlights</h2>
              <ul class="mt-4 divide-y divide-line border-y border-line">${(d.highlights || []).map((h) =>
                `<li class="flex gap-4 py-4 text-lg leading-snug"><span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun-50 text-sun-600">${ICON.star}</span><span>${esc(h)}</span></li>`).join('')}</ul>
            </section>

            <section class="mt-12 grid gap-5 md:grid-cols-2">
              <div class="rounded-3xl bg-sun-50 p-6 sm:p-7">
                <h2 class="font-display text-xl font-bold">What's included</h2>
                <ul class="mt-5 space-y-3.5 leading-snug">${included(d.includes || [])}</ul>
              </div>
              <div class="rounded-3xl bg-mist p-6 sm:p-7">
                <h2 class="font-display text-xl font-bold">Not included</h2>
                <ul class="mt-5 space-y-3.5 leading-snug">${notIncluded(d.notIncluded || [])}</ul>
              </div>
            </section>

            <section class="on-dark zellige mt-12 flex flex-col gap-5 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div><h2 class="font-display text-xl font-bold">Questions about this trip?</h2><p class="mt-1 text-white/70">We reply on WhatsApp, day and night.</p></div>
              <a href="https://wa.me/${WA}?text=${encodeURIComponent('Hi! I have a question about "' + d.title + '".')}" target="_blank" rel="noopener" class="shrink-0 rounded-full bg-sun px-7 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-sun-600">Chat with us</a>
            </section>
          </div>

          <div class="lg:col-span-5 lg:sticky lg:top-24">${ticket(d)}</div>
        </div>
      </section>

      <section class="bg-mist" aria-labelledby="more-h">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-h" class="font-display text-3xl font-bold tracking-tight">More ${esc(cat.name.toLowerCase())} from Marrakech</h2>
            <a href="${cat.href}" class="font-semibold text-brand underline underline-offset-4 hover:text-brand-600">See all</a>
          </div>
          <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${relatedCards(id, cat)}</div>
        </div>
      </section>

      <div id="mobileBar" class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-line bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 lg:hidden">
        <div><p id="barLabel" class="text-xs text-slate2"></p><p id="barPrice" class="font-display text-2xl font-bold leading-none"></p></div>
        <a href="#book" class="cta-mode rounded-full px-8 py-3.5 text-sm font-semibold">Book now</a>
      </div>`;

    document.body.classList.toggle('has-bar', !checkoutOpen);
    updateBooking();
    if (keep) window.scrollTo(0, scrollY);
    animate = false;

    // Hide the phone bar while the ticket itself is on screen
    const bar = document.getElementById('mobileBar'), book = document.getElementById('book');
    if (bar && book && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        bar.classList.toggle('translate-y-full', entries[0].isIntersecting);
      }, { threshold: 0.25 }).observe(book);
    }
  }

  // ── events ──
  document.addEventListener('click', (e) => {
    if (!st.id) return;
    const op = e.target.closest('[data-opt]');
    if (op) { st.type = op.dataset.opt; writeStore('fe_mode', st.type); updateBooking(); return; }
    if (e.target.closest('[data-checkout-back]')) { leaveCheckout(); return; }
    if (e.target.closest('#bReq')) { showCheckout(true); return; }
    const kk = e.target.closest('[data-kids]');
    if (kk) { st.children = Math.min(MAX_PEOPLE, Math.max(0, st.children + parseInt(kk.dataset.kids, 10))); updateBooking(); return; }
    const pp = e.target.closest('[data-people]');
    if (pp) {
      st.people = clampPeople(st.people + parseInt(pp.dataset.people, 10));
      writeStore('fe_people', String(st.people));
      updateBooking();
      return;
    }
    if (e.target.closest('#shareBtn')) {
      const d = D[st.id], label = document.getElementById('shareLabel');
      const done = () => { label.textContent = 'Link copied'; setTimeout(() => { label.textContent = 'Share'; }, 2200); };
      if (navigator.share) navigator.share({ title: d.title, url: location.href }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done).catch(() => {});
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'bDate' && st.id) { st.date = e.target.value; updateBooking(); }
  });

  window.addEventListener('fe:currency', () => {
    if (!st.id) return;
    render(st.id, true);
    if (checkoutOpen && window.FE_BOOKING) window.FE_BOOKING.refresh();
  });

  // ── boot ──
  const id = params.get('id') || decodeURIComponent(location.hash.slice(1));
  if (root) {
    if (id) { render(id); if (location.hash === '#checkout' && D[id]) showCheckout(false); }
    else renderNotFound();
  }
})();
