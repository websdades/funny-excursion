// Page de produit unique dynamique — trip.html?id=essaouira&type=group&people=2&date=2026-12-01
// Affiche les détails complets avec le ticket de réservation à côté. Pas de fichiers HTML par produit.
(function () {
  'use strict';

  const D = window.destData || {};
  const WA = '212632902094';
  const SITE = 'https://funny-excursions.com/';

  const MODES = {
    private: { label: 'Privé', blurb: 'Votre propre véhicule et chauffeur-guide. Vous fixez le rythme. Un seul prix pour tout le trajet.' },
    group: { label: 'Groupe', blurb: 'Partagez le voyage avec d\'autres voyageurs. Le prix est par personne.' },
  };

  // Même ordre que les pages de listes (utilisé pour les fil d'Ariane et "plus de voyages")
  const LISTS = {
    excursions: ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', 'agafay'],
    tours: ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5'],
    activities: ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute'],
  };
  const CATS = {
    excursions: { name: 'Excursions', href: 'excursions.html' },
    tours: { name: 'Circuits désert', href: 'desert-tours.html' },
    activities: { name: 'Activités', href: 'activities.html' },
  };

  // ── helpers ──
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FP = window.FE_PRICING; // pricing.js : comment chaque produit est tarifié
  const hasGroup = (d) => FP.hasGroup(d);
  const isActivity = (d) => FP.kind(d) === 'activity';
  // Chaque voyage, activité et circuit nécessite au moins 2 voyageurs
  const MIN_PEOPLE = 2, MAX_PEOPLE = 20;
  const clampPeople = (n) => Math.min(MAX_PEOPLE, Math.max(MIN_PEOPLE, n || MIN_PEOPLE));
  const today = () => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  };
  const categoryOf = (id) => {
    for (const key in LISTS) if (LISTS[key].indexOf(id) > -1) return Object.assign({ key }, CATS[key]);
    return { key: 'excursions', name: 'Voyages', href: 'index.html' };
  };
  const readStore = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const writeStore = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  // Les prix proviennent de votre feuille dans une seule devise ; currency.js les affiche dans la devise du visiteur
  const FE = window.FE_CURRENCY || {
    code: 'USD', isBase: true,
    toLocal: (u) => Math.round(u), format: (n) => '$' + Math.round(n), price: (u) => '$' + Math.round(u),
    diff: (a, b) => '$' + Math.round(a - b), usd: (n) => '$' + Math.round(n),
  };
  let animate = true; // L'animation d'entrée s'exécute une seule fois, pas à chaque changement de devise
  // Les activités n'ont pas de choix Privé/Groupe, leur URL ne comporte donc pas de "type"
  const tripUrl = (id, type) => `trip.html?id=${encodeURIComponent(id)}` + (FP.kind(D[id]) === 'trip' ? `&type=${type}` : '');

  // ── icônes ──
  const ic = (paths, cls) => `<svg class="${cls || 'h-5 w-5'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const ICON = {
    clock: ic('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    car: ic('<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'),
    pin: ic('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
    cal: ic('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    users: ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    share: ic('<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/>', 'h-4 w-4'),
    check: ic('<path d="M20 6 9 17l-5-5"/>', 'h-3.5 w-3.5').replace('stroke-width="2"', 'stroke-width="3.2"'),
    dash: ic('<path d="M6 12h12"/>', 'h-3.5 w-3.5').replace('stroke-width="2"', 'stroke-width="3"'),
    star: '<svg class="h-4 w-4" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5 3.6 3.6Z"/></svg>',
    wa: '<svg class="h-5 w-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
  };

  // Rayons de soleil du logo, utilisés discrètement derrière le titre
  const sun = (() => {
    let rays = '';
    for (let i = 0; i < 16; i++) {
      const a = (i * 22.5 * Math.PI) / 180, r1 = 96, r2 = i % 2 === 0 ? 140 : 122;
      rays += `<line x1="${(200 + r1 * Math.cos(a)).toFixed(1)}" y1="${(200 + r1 * Math.sin(a)).toFixed(1)}" x2="${(200 + r2 * Math.cos(a)).toFixed(1)}" y2="${(200 + r2 * Math.sin(a)).toFixed(1)}"/>`;
    }
    return `<svg viewBox="0 0 400 400" class="pointer-events-none absolute -right-20 -top-24 hidden w-72 opacity-90 sm:block lg:right-8 lg:w-80" aria-hidden="true"><g stroke="#F8B810" stroke-width="13" stroke-linecap="round">${rays}</g><circle cx="200" cy="200" r="74" fill="#F8B810"/></svg>`;
  })();

  // Si une image locale est manquante, utiliser la copie WordPress
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.fallback && !t.dataset.tried) { t.dataset.tried = '1'; t.src = t.dataset.fallback; }
  }, true);

  // ── état ──
  const params = new URLSearchParams(location.search);
  const st = { id: '', type: 'private', people: 2, children: 0, transport: '', date: '' }; // people = adultes
  const root = document.getElementById('trip-root');

  // ── blocs de construction ──
  const img = (d, cls, eager) =>
    `<img src="${esc(d.image)}" data-fallback="${esc(d.wpFallback || '')}" alt="${esc(d.title)}" class="${cls}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

  // Excursions : le choix Privé / Groupe, chacun avec son propre prix et mode de facturation
  function tile(type, d) {
    const h = FP.headlineText(d, type);
    return `<button type="button" class="mode-tile compact" data-opt="${type}" data-v="${type}" aria-pressed="${st.type === type}">
      <span class="t">${MODES[type].label}</span>
      <span class="font-display text-2xl font-bold leading-none text-ink">${esc(h.text)}</span>
      <span class="text-xs text-slate2">${h.per}</span></button>`;
  }

  // Activités : mode de transport (gratuit, prise en charge groupe, transport privé, sur demande)
  function transportBlock(d) {
    const t = d.pricing.transport || { type: 'none' };
    if (t.type === 'free') {
      return `<div class="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3 text-sm"><span class="font-semibold">Transport</span><span class="font-semibold">Inclus</span></div>`;
    }
    if (t.type === 'contact') {
      return `<div class="mt-4 rounded-2xl bg-mist px-4 py-3 text-sm"><p class="font-semibold">Transport</p><p class="mt-0.5 text-slate2">Non inclus dans le prix. Contactez-nous pour l'organiser.</p></div>`;
    }
    if (t.type !== 'options') return '';
    const choices = FP.transportChoices(d).map((c) => {
      const amount = FE.format(FE.toLocal(c.base));
      const price = c.key === 'none' ? 'Gratuit' : `+${c.from ? 'à partir de ' : ''}${amount}`;
      const per = c.key === 'none' ? '' : ` <span class="font-sans text-xs font-normal text-slate2">${c.per === 'person' ? 'par personne' : 'par trajet'}</span>`;
      return `<button type="button" class="mode-tile compact w-full" data-transport="${c.key}" data-v="private" aria-pressed="${st.transport === c.key}">
        <span class="t">${c.label}</span>
        <span class="font-display text-xl font-bold leading-none text-ink">${esc(price)}${per}</span>
        <span class="text-xs text-slate2">${esc(c.desc)}</span></button>`;
    }).join('');
    return `<p id="transportLabel" class="mt-5 text-sm font-semibold">Comment souhaitez-vous vous y rendre ?</p>
      <div class="mt-2 grid gap-2" role="group" aria-labelledby="transportLabel">${choices}</div>`;
  }

  function stepper(title, sub, attr, out, val, minus, plus, mt) {
    return `<div class="mt-${mt} flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 ring-1 ring-line">
          <span><span class="block text-sm font-semibold">${title}</span><span class="block text-xs text-slate2">${sub}</span></span>
          <span class="flex items-center gap-1">
            <button type="button" ${attr}="-1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="${minus}">&minus;</button>
            <output id="${out}" class="min-w-[2.25rem] text-center text-lg font-bold" aria-live="polite">${val}</output>
            <button type="button" ${attr}="1" class="grid h-10 w-10 place-items-center rounded-full text-xl font-semibold ring-1 ring-line transition-colors hover:bg-mist disabled:opacity-35" aria-label="${plus}">+</button>
          </span>
        </div>`;
  }

  function ticket(d) {
    const act = isActivity(d);
    const intro = act ? 'Le prix est par personne.' : (hasGroup(d) ? 'Comment souhaitez-vous voyager ?' : 'Ce voyage s\'effectue en formule privée.');
    const choose = act
      ? transportBlock(d)
      : `<div class="mt-4 grid ${hasGroup(d) ? 'grid-cols-2' : 'grid-cols-1'} gap-3" role="group" aria-labelledby="travelStyleLabel">${tile('private', d)}${hasGroup(d) ? tile('group', d) : ''}</div>
        <p class="mt-3 min-h-[2.5rem] text-sm leading-snug text-slate2"><span class="p-private">${MODES.private.blurb}</span><span class="p-group">${MODES.group.blurb}</span></p>`;
    return `<div id="book" class="ticket ${animate ? 'rise' : ''} scroll-mt-24" style="--d:.15s" role="region" aria-label="Réserver ce voyage">
      <div class="ticket-top bg-white p-6 pb-8 sm:p-7 sm:pb-9">
        <h2 class="font-display text-2xl font-bold tracking-tight">Réserver ce voyage</h2>
        <p class="mt-1 text-sm text-slate2" id="travelStyleLabel">${intro}</p>
        ${choose}
        ${stepper('Adultes', `Minimum ${MIN_PEOPLE}`, 'data-people', 'pCount', st.people, 'Moins d\'adultes', 'Plus d\'adultes', act ? 5 : 4)}
        ${stepper('Enfants', 'Facultatif', 'data-kids', 'kCount', st.children, 'Moins d\'enfants', 'Plus d\'enfants', 3)}
        <label class="mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 ring-line focus-within:ring-2 focus-within:ring-ink">
          <span class="text-sm font-semibold">Date</span>
          <input type="date" id="bDate" class="min-w-0 text-right" min="${today()}" value="${esc(st.date)}">
        </label>
      </div>

      <div class="ticket-bottom bg-mist p-6 pt-8 sm:p-7 sm:pt-9">
        <dl id="quoteLines" class="space-y-2 text-sm"></dl>
        <div class="mt-4 flex items-end justify-between gap-4 border-t border-line pt-4">
          <p class="text-sm text-slate2">Total estimé</p>
          <p id="bTotal" class="font-display text-4xl font-bold leading-none" aria-live="polite"></p>
        </div>
        <div id="quoteNotes" class="mt-3 space-y-1 text-xs leading-relaxed text-slate2"></div>
        <button type="button" id="bReq" class="cta-mode mt-5 block w-full rounded-full px-6 py-4 text-center font-semibold">Réserver en privé</button>
        <a id="bWa" href="#" target="_blank" rel="noopener" class="mt-3 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-center font-semibold ring-2 ring-ink/10 transition-colors hover:ring-ink/30">${ICON.wa} Réserver sur WhatsApp</a>
        <p id="curNote" hidden class="mt-4 text-center text-xs leading-relaxed text-slate2">Les prix sont convertis à un taux approximatif. Nous confirmons le montant exact avec vous.</p>
        <p class="mt-4 text-center text-xs leading-relaxed text-slate2">Aucun paiement en ligne. Nous confirmons les détails avec vous d'abord.</p>
      </div>
    </div>`;
  }

  function facts(d) {
    const t = (d.pricing && d.pricing.transport) || { type: 'none' };
    const last = isActivity(d)
      ? [ICON.car, 'Transport', { free: 'Gratuit', options: 'Prise en charge groupe ou privé', contact: 'Sur demande', none: 'Nous consulter' }[t.type]]
      : [ICON.users, 'Style de voyage', hasGroup(d) ? 'Privé ou groupe' : 'Privé uniquement'];
    const rows = [
      [ICON.clock, 'Durée', d.duration],
      [ICON.pin, 'Lieu de départ', d.distance],
      [ICON.cal, 'Départs', /every day/i.test(d.tag || '') ? 'Tous les jours' : 'Nous consulter pour les dates'],
      last,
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
          <p class="mt-3 flex items-baseline gap-2"><span class="p-private font-display text-2xl font-bold">${esc(FP.headlineText(x, 'private').text)}</span><span class="p-group font-display text-2xl font-bold">${esc(FP.headlineText(x, 'group').text)}</span><span class="p-private text-xs text-slate2">${FP.headlineText(x, 'private').per}</span><span class="p-group text-xs text-slate2">${FP.headlineText(x, 'group').per}</span></p>
        </div></a>`;
    }).join('');
  }

  // Les choix actuels requis par le module de tarification
  const selection = () => ({ type: st.type, adults: st.people, children: st.children, transport: st.transport });

  // ── calculs de réservation + liens (synchronise également la barre mobile et l'URL) ──
  function updateBooking() {
    const d = D[st.id];
    if (!d) return;
    const act = isActivity(d);
    const q = FP.quote(d, selection());
    root.dataset.m = st.type;
    root.querySelectorAll('[data-opt]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opt === st.type)));
    root.querySelectorAll('[data-transport]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.transport === q.transport)));
    document.getElementById('pCount').textContent = st.people;
    document.getElementById('kCount').textContent = st.children;
    root.querySelector('[data-kids="-1"]').disabled = st.children <= 0;
    root.querySelector('[data-kids="1"]').disabled = st.children >= MAX_PEOPLE;
    root.querySelector('[data-people="-1"]').disabled = st.people <= MIN_PEOPLE;
    root.querySelector('[data-people="1"]').disabled = st.people >= MAX_PEOPLE;

    document.getElementById('quoteLines').innerHTML = q.lines.map((l) =>
      `<div class="flex items-baseline justify-between gap-4"><dt class="${l.muted ? 'text-slate2' : ''}">${esc(l.label)}</dt><dd class="text-right font-semibold ${l.muted ? 'font-normal text-slate2' : ''}">${esc(l.value)}</dd></div>`).join('');
    document.getElementById('bTotal').textContent = q.totalLabel;
    document.getElementById('quoteNotes').innerHTML = q.notes.map((n) => `<p>${esc(n)}</p>`).join('');

    const msg = `Bonjour ! Je souhaite réserver "${d.title}" ${q.requestText}${st.date ? ' le ' + st.date : ''}. Total estimé : ${q.totalFull}.`;
    document.getElementById('bWa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    document.getElementById('bReq').textContent = act ? 'Réserver cette activité' : (st.type === 'group' ? 'Réserver une place en groupe' : 'Réserver en privé');

    const barPrice = document.getElementById('barPrice');
    if (barPrice) {
      const h = FP.headlineText(d, st.type);
      barPrice.textContent = h.text;
      document.getElementById('barLabel').textContent = act ? 'prix par personne' : `prix ${MODES[st.type].label.toLowerCase()} ${h.per}`;
    }
    const note = document.getElementById('curNote');
    if (note) note.hidden = FE.isBase;
    root.querySelectorAll('[data-rel]').forEach((a) => { a.href = tripUrl(a.dataset.rel, st.type); });
    // Conserve les choix dans la barre d'adresse pour maintenir l'état lors d'un rechargement ou partage
    const dateInput = document.getElementById('bDate');
    if (dateInput && dateInput.value !== st.date) dateInput.value = st.date;
    try {
      const url = new URL(location.href), sp = url.searchParams;
      if (act) { sp.delete('type'); if (q.transport) sp.set('transport', q.transport); else sp.delete('transport'); }
      else { sp.set('type', st.type); sp.delete('transport'); }
      sp.set('people', st.people);
      if (st.children) sp.set('children', st.children); else sp.delete('children');
      if (st.date) sp.set('date', st.date); else sp.delete('date');
      history.replaceState(history.state, '', url);
    } catch (e) {}
  }

  // Tout ce dont le formulaire de réservation (booking.js) a besoin, dans la devise du visiteur
  function bookingDetail() {
    const d = D[st.id];
    const q = FP.quote(d, selection());
    return {
      id: st.id, title: d.title, kind: q.kind, type: q.type, adults: q.adults, children: q.children, transport: q.transport, date: st.date,
      styleRow: q.kind === 'trip' ? ['Style de voyage', q.type === 'group' ? 'Groupe' : 'Privé'] : null,
      lines: q.lines, notes: q.notes,
      totalText: q.totalLabel, totalFull: q.totalFull, converted: !FE.isBase,
      whoText: q.whoText, requestText: q.requestText, priceDetails: q.details,
      image: d.image, fallback: d.wpFallback || '',
      pageUrl: location.origin + location.pathname.replace(/[^/]*$/, '') + 'trip.html?id=' + encodeURIComponent(st.id),
    };
  }

  // ── Paiement / Réservation : s'effectue sur CETTE page. La vue voyage est remplacée par une vue de paiement ──
  let checkoutOpen = false, pushed = false, savedY = 0;
  function ensureViews() {
    if (!document.getElementById('tripView')) root.innerHTML = '<div id="tripView"></div><div id="checkoutView" hidden></div>';
  }
  function showCheckout(push) {
    if (!window.FE_BOOKING || !window.FE_BOOKING.begin) { // Si booking.js est absent : redirection vers la page de contact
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
    document.title = `Finaliser votre réservation | ${D[st.id].title} | Funny Excursions`;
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
    updateBooking();
    window.scrollTo(0, savedY);
  }
  function leaveCheckout() {
    if (pushed) { pushed = false; history.back(); }
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} showTrip(); }
  }
  window.addEventListener('popstate', () => {
    if (!st.id) return;
    if (location.hash === '#checkout') showCheckout(false);
    else if (checkoutOpen) { pushed = false; showTrip(); }
  });

  // ── SEO : titre, description, balises sociales, données structurées ──
  function setMeta(id, d, cat) {
    document.title = `${d.title} | Funny Excursions`;
    const desc = d.description.length > 155 ? d.description.slice(0, 154).replace(/\s+\S*$/, '') + '…' : d.description;
    const set = (sel, attr, val, make) => {
      let el = document.querySelector(sel);
      if (!el && make) { el = document.createElement(make.tag); Object.keys(make.attrs).forEach((k) => el.setAttribute(k, make.attrs[k])); document.head.appendChild(el); }
      if (el) el.setAttribute(attr, val);
    };
    const url = `${SITE}fr/trip.html?id=${encodeURIComponent(id)}`;
    set('meta[name="description"]', 'content', desc);
    set('meta[property="og:title"]', 'content', document.title);
    set('meta[property="og:description"]', 'content', desc);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:image"]', 'content', SITE + d.image, { tag: 'meta', attrs: { property: 'og:image' } });
    set('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });

    const cur = FE.base || 'USD';
    const offer = (name, price, perPerson) => Object.assign({ '@type': 'Offer', name, price: String(price), priceCurrency: cur, availability: 'https://schema.org/InStock', url },
      perPerson ? { eligibleQuantity: { '@type': 'QuantitativeValue', minValue: MIN_PEOPLE } } : {});
    const offers = isActivity(d)
      ? [offer('Par personne', d.pricing.person, true)]
      : [offer('Privé (prix par trajet)', d.pricing.private.amount, false)].concat(hasGroup(d) ? [offer('Groupe (prix par personne)', d.pricing.group.amount, true)] : []);
    const ld = [{
      '@context': 'https://schema.org', '@type': 'TouristTrip', name: d.title, description: d.description, image: SITE + d.image,
      touristType: isActivity(d) ? undefined : (hasGroup(d) ? ['Privé', 'Groupe'] : ['Privé']),
      provider: { '@type': 'TravelAgency', name: 'Funny Excursions', url: SITE, telephone: '+212632902094' },
      offers,
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE + 'fr/index.html' },
        { '@type': 'ListItem', position: 2, name: cat.name, item: SITE + 'fr/' + cat.href },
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
      <h1 class="font-display text-4xl font-bold tracking-tight">Nous n'avons pas trouvé ce voyage</h1>
      <p class="mt-3 text-lg text-slate2">Le lien est peut-être incomplet. Choisissez un voyage dans nos listes.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="fr/excursions.html" class="rounded-full bg-brand px-7 py-3.5 font-semibold text-white hover:bg-brand-600">Excursions d'une journée</a>
        <a href="fr/desert-tours.html" class="rounded-full bg-sun px-7 py-3.5 font-semibold text-ink hover:bg-sun-600">Circuits dans le désert</a>
        <a href="fr/activities.html" class="rounded-full px-7 py-3.5 font-semibold ring-2 ring-ink/15 hover:bg-mist">Activités</a>
      </div></div>`;
  }

  function render(id, keep) {
    const d = D[id];
    if (!d) { renderNotFound(); return; }
    const cat = categoryOf(id);

    if (!keep) {
      st.id = id;
      st.type = FP.safeType(d, params.get('type') || (readStore('fe_mode') === 'group' ? 'group' : 'private'));
      st.transport = FP.safeTransport(d, params.get('transport'));
      st.people = clampPeople(parseInt(params.get('people'), 10) || parseInt(readStore('fe_people'), 10));
      st.date = params.get('date') || '';
      st.children = Math.min(MAX_PEOPLE, Math.max(0, parseInt(params.get('children'), 10) || 0));
      setMeta(id, d, cat);
    }
    const scrollY = window.scrollY;

    root.dataset.m = st.type;
    ensureViews();
    document.getElementById('tripView').innerHTML = `
      <section class="relative overflow-hidden bg-white">
        ${sun}
        <div class="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
          <nav aria-label="Fil d'Ariane" class="text-sm text-slate2"><a href="fr/index.html" class="hover:underline">Accueil</a> / <a href="fr/${cat.href}" class="hover:underline">${esc(cat.name)}</a></nav>
          <div class="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <h1 class="max-w-4xl text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">${esc(d.title)}</h1>
            <button type="button" id="shareBtn" class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-line transition-colors hover:ring-ink">${ICON.share}<span id="shareLabel">Partager</span></button>
          </div>
        </div>
      </section>

      <section class="bg-white">
        <div class="mx-auto grid max-w-7xl items-start gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24 lg:pt-8">
          <div class="lg:col-span-7">
            <div class="${animate ? 'rise' : ''} relative overflow-hidden rounded-3xl bg-mist">
              ${img(d, 'aspect-[16/10] w-full object-cover', true)}
            </div>
            ${facts(d)}

            <section class="mt-12" aria-labelledby="about-h">
              <h2 id="about-h" class="font-display text-2xl font-bold tracking-tight">À propos de ce voyage</h2>
              <p class="mt-4 max-w-[66ch] text-lg leading-relaxed text-ink/80">${esc(d.description)}</p>
            </section>

            <section class="mt-12" aria-labelledby="hl-h">
              <h2 id="hl-h" class="font-display text-2xl font-bold tracking-tight">Points forts</h2>
              <ul class="mt-4 divide-y divide-line border-y border-line">${(d.highlights || []).map((h) =>
                `<li class="flex gap-4 py-4 text-lg leading-snug"><span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun-50 text-sun-600">${ICON.star}</span><span>${esc(h)}</span></li>`).join('')}</ul>
            </section>

            <section class="mt-12 grid gap-5 md:grid-cols-2">
              <div class="rounded-3xl bg-sun-50 p-6 sm:p-7">
                <h2 class="font-display text-xl font-bold">Ce qui est inclus</h2>
                <ul class="mt-5 space-y-3.5 leading-snug">${included(d.includes || [])}</ul>
              </div>
              <div class="rounded-3xl bg-mist p-6 sm:p-7">
                <h2 class="font-display text-xl font-bold">Ce qui n'est pas inclus</h2>
                <ul class="mt-5 space-y-3.5 leading-snug">${notIncluded(d.notIncluded || [])}</ul>
              </div>
            </section>

            <section class="on-dark zellige mt-12 flex flex-col gap-5 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div><h2 class="font-display text-xl font-bold">Des questions sur ce voyage ?</h2><p class="mt-1 text-white/70">Nous répondons sur WhatsApp, de jour comme de nuit.</p></div>
              <a href="https://wa.me/${WA}?text=${encodeURIComponent('Bonjour ! J\'ai une question concernant "' + d.title + '".')}" target="_blank" rel="noopener" class="shrink-0 rounded-full bg-sun px-7 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-sun-600">Discuter avec nous</a>
            </section>
          </div>

          <div class="lg:col-span-5 lg:sticky lg:top-24">${ticket(d)}</div>
        </div>
      </section>

      <section class="bg-mist" aria-labelledby="more-h">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-h" class="font-display text-3xl font-bold tracking-tight">Plus de ${esc(cat.name.toLowerCase())} au départ de Marrakech</h2>
            <a href="fr/${cat.href}" class="font-semibold text-brand underline underline-offset-4 hover:text-brand-600">Tout voir</a>
          </div>
          <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${relatedCards(id, cat)}</div>
        </div>
      </section>

      <div id="mobileBar" class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-line bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 lg:hidden">
        <div><p id="barLabel" class="text-xs text-slate2"></p><p id="barPrice" class="font-display text-2xl font-bold leading-none"></p></div>
        <a href="#book" class="cta-mode rounded-full px-8 py-3.5 text-sm font-semibold">Réserver</a>
      </div>`;

    document.body.classList.toggle('has-bar', !checkoutOpen);
    updateBooking();
    if (keep) window.scrollTo(0, scrollY);
    animate = false;

    // Masquer la barre téléphonique lorsque le ticket lui-même est à l'écran
    const bar = document.getElementById('mobileBar'), book = document.getElementById('book');
    if (bar && book && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        bar.classList.toggle('translate-y-full', entries[0].isIntersecting);
      }, { threshold: 0.25 }).observe(book);
    }
  }

  // ── événements ──
  document.addEventListener('click', (e) => {
    if (!st.id) return;
    const op = e.target.closest('[data-opt]');
    if (op) { st.type = op.dataset.opt; writeStore('fe_mode', st.type); updateBooking(); return; }
    const tp = e.target.closest('[data-transport]');
    if (tp) { st.transport = tp.dataset.transport; updateBooking(); return; }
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
      const done = () => { label.textContent = 'Lien copié'; setTimeout(() => { label.textContent = 'Partager'; }, 2200); };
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

  // ── démarrage ──
  const id = params.get('id') || decodeURIComponent(location.hash.slice(1));
  if (root) {
    if (id) { render(id); if (location.hash === '#checkout' && D[id]) showCheckout(false); }
    else renderNotFound();
  }
})();