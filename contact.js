// Contact & booking form
// - 3 steps with validation
// - Prefilled when the visitor comes from a trip page (?trip=…&type=…&people=…&date=…)
// - Sends through booking.php (the PHP backend) via booking.js
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  if (!form) return;

  const D = window.destData || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (p) => parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0;
  const MIN_TRIP_PEOPLE = 2; // trips, tours and activities (transfers and car rental can be 1)
  // Activities (priced per person) can be booked by 1 person; trips and tours need 2
  const minFor = (item) => (item && window.FE_PRICING && window.FE_PRICING.kind(item) === 'activity' ? 1 : MIN_TRIP_PEOPLE);
  const sym = (p) => String(p).replace(/[0-9.,\s]/g, '') || '$';

  // Same order as the listing pages
  const GROUPS = [
    ['Day trips from Marrakech', ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', 'agafay']],
    ['Desert tours from Marrakech', ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5']],
    ['Marrakech activities', ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute']],
  ];

  // ── 1. Build the "interest" list from your trip data (stays in sync with destinations.js) ──
  const select = $('interest');
  const other = [...select.options].find((o) => /Other \/ Not Sure/i.test(o.textContent));
  const addGroup = (label, options) => {
    const og = document.createElement('optgroup');
    og.label = label;
    options.forEach((o) => {
      const opt = document.createElement('option');
      opt.value = o.value; opt.textContent = o.value;
      if (o.id) opt.dataset.id = o.id;
      og.appendChild(opt);
    });
    select.insertBefore(og, other || null);
  };
  GROUPS.forEach(([label, ids]) => {
    const items = ids.filter((id) => D[id]).map((id) => ({ id, value: D[id].title }));
    if (items.length) addGroup(label, items);
  });
  addGroup('Transport', [{ value: 'Airport Transfer' }, { value: 'Car Rental With Driver' }]);

  // ── 2. Prefill from the URL ──
  const params = new URLSearchParams(location.search);
  const tripId = params.get('trip');
  const d = D[tripId];
  const FP = window.FE_PRICING;   // pricing.js: how every product is priced
  const type = d && FP ? FP.safeType(d, params.get('type')) : '';
  const rawPeople = parseInt(params.get('people'), 10) || 0;
  const people = d ? Math.min(20, Math.max(minFor(d), rawPeople)) : Math.min(20, Math.max(0, rawPeople));
  const date = /^\d{4}-\d{2}-\d{2}$/.test(params.get('date') || '') ? params.get('date') : '';

  const today = new Date();
  $('date').min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  if (d) {
    const opt = [...select.options].find((o) => o.dataset.id === tripId);
    if (opt) select.value = opt.value;
  } else if (params.get('interest')) {
    const wanted = params.get('interest').toLowerCase();
    const opt = [...select.options].find((o) => o.value && o.value.toLowerCase() === wanted);
    if (opt) select.value = opt.value;
  }
  if (people) $('people').value = people;
  if (date) $('date').value = date;

  let autoMsg = ''; // the message we wrote ourselves, so we only replace it if the visitor hasn't edited it
  let tripCtx = { transport: '', details: '' }; // extra facts about the chosen trip, sent with the request

  function applyTrip() {
    const q = FP.quote(d, { type, adults: people || minFor(d), children: 0, transport: params.get('transport') });
    $('travel_style').value = q.kind === 'trip' ? q.type : '';
    $('estimated_total').value = people ? q.totalFull : '';
    tripCtx = { transport: q.transport, details: people ? q.details : '' };

    const pretty = date ? new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const bits = [];
    if (q.kind === 'trip') bits.push(q.type === 'group' ? 'Group trip' : 'Private trip');
    if (people) bits.push(`${people} ${people === 1 ? 'adult' : 'adults'}`);
    if (pretty) bits.push(pretty);
    if (people) bits.push(`estimated total ${q.totalLabel}`);

    const box = $('requestSummary');
    box.innerHTML = `<p class="text-sm font-semibold text-ink/70">Your request</p>
      <p class="mt-1 font-display text-lg font-bold leading-snug">${esc(d.title)}</p>
      <p class="mt-1 text-sm text-ink/80">${esc(bits.join(', '))}</p>
      <a href="trip.html?id=${encodeURIComponent(tripId)}${q.kind === 'trip' ? '&type=' + q.type : ''}" class="mt-2 inline-block text-sm font-semibold underline underline-offset-4 hover:text-brand">Change trip or options</a>`;
    box.hidden = false;

    const msg = $('message');
    const text = `Hi! I'd like to book "${d.title}"` + (people ? ` ${q.requestText}` : '') +
      (pretty ? ` on ${pretty}` : '') + '.' + (people ? ` Estimated total: ${q.totalFull}.` : '');
    if (!msg.value.trim() || msg.value === autoMsg) msg.value = text;
    autoMsg = text;
  }
  if (d && FP) {
    applyTrip();
    window.addEventListener('fe:currency', applyTrip);
  }

  // Trips, tours and activities need at least 2 adults; transfers and "other" don't
  const peopleInput = $('people'), peopleHint = $('peopleHint');
  function syncPeopleRule() {
    const opt = select.options[select.selectedIndex];
    const isTrip = !!(opt && opt.dataset.id);
    const v = parseInt(peopleInput.value, 10);
    const minP = isTrip ? minFor(D[opt.dataset.id]) : 1;
    peopleInput.min = minP;
    peopleInput.placeholder = isTrip ? `Minimum ${minP}` : 'e.g. 2';
    peopleHint.hidden = !isTrip || minP < 2;
    peopleInput.setCustomValidity(isTrip && peopleInput.value !== '' && v < minP
      ? `Our trips and tours need at least ${minP} adults.` : '');
  }
  select.addEventListener('change', syncPeopleRule);
  peopleInput.addEventListener('input', syncPeopleRule);
  syncPeopleRule();

  // ── 3. Steps ──
  const panes = [...form.querySelectorAll('[data-step]')];
  const dots = [...form.querySelectorAll('[data-dot]')];
  const lines = [...form.querySelectorAll('[data-line]')];
  const prev = $('prevBtn'), next = $('nextBtn'), submit = $('submitBtn');
  let cur = 0;

  function show(n, focus) {
    cur = n;
    panes.forEach((p, i) => { p.hidden = i !== cur; });
    dots.forEach((li, i) => {
      const dot = li.querySelector('.dot');
      dot.className = 'dot grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ' +
        (i < cur ? 'bg-brand text-white' : i === cur ? 'bg-ink text-white' : 'bg-mist text-slate2');
      dot.textContent = i < cur ? '✓' : String(i + 1);
      li.querySelector('.name').className = 'name hidden text-sm font-semibold sm:inline ' + (i > cur ? 'text-slate2' : 'text-ink');
      if (i === cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    lines.forEach((ln, i) => { ln.className = 'h-0.5 min-w-[1.5rem] flex-1 rounded ' + (i < cur ? 'bg-brand' : 'bg-line'); });
    prev.classList.toggle('invisible', cur === 0);
    next.hidden = cur === panes.length - 1;
    submit.hidden = cur !== panes.length - 1;
    if (focus) {
      const first = panes[cur].querySelector('input:not([type=hidden]), select, textarea');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function stepIsValid(i) {
    const fields = panes[i].querySelectorAll('input, select, textarea');
    for (const f of fields) if (!f.checkValidity()) { f.reportValidity(); return false; }
    return true;
  }
  const goNext = () => { if (stepIsValid(cur) && cur < panes.length - 1) show(cur + 1, true); };

  next.addEventListener('click', goNext);
  prev.addEventListener('click', () => { if (cur > 0) show(cur - 1, true); });

  // ── 4. Send to booking.php (the PHP backend) ──
  const errBox = $('formError');
  const showError = (text) => { errBox.querySelector('[data-text]').textContent = text; errBox.hidden = false; errBox.scrollIntoView({ block: 'nearest' }); };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cur < panes.length - 1) { goNext(); return; } // Enter key on an earlier step = "next"
    for (let i = 0; i < panes.length; i++) {
      if (!stepIsValid(i)) { show(i, false); stepIsValid(i); return; }
    }
    if (!window.FE_BOOKING) { showError('The booking service did not load. Please refresh the page, or message us on WhatsApp.'); return; }

    const opt = select.options[select.selectedIndex];
    const adults = parseInt($('people').value, 10) || 0;
    const tripChosen = opt && opt.dataset.id ? opt.dataset.id : '';
    const when = $('date').value;
    const payload = {
      request_type: 'inquiry',
      customer_name: $('name').value.trim(),
      customer_phone: $('phone').value.trim(),
      customer_email: $('email').value.trim(),
      trip_id: tripChosen && adults >= minFor(D[tripChosen]) ? tripChosen : '', // lets the server enforce "at least 2 adults" for trips
      trip_destination: select.value,
      travel_style: $('travel_style').value,
      booking_date: when ? new Date(when + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      adults_count: adults || '',
      notes: $('message').value.trim(),
      estimated_total: $('estimated_total').value,
      transport_choice: tripCtx.transport,
      price_details: tripCtx.details,
      page_url: location.href,
      website: form.elements.website ? form.elements.website.value : '', // spam trap
    };

    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    errBox.hidden = true;

    window.FE_BOOKING.send(payload)
      .then(() => {
        submit.textContent = 'Message sent!';
        setTimeout(() => { location.href = 'thank-you.html'; }, 900);
      })
      .catch((err) => {
        console.error('Sending failed:', err);
        submit.disabled = false;
        submit.textContent = label;
        showError(err.code === 'phone' ? 'Please check your phone number.'
          : err.code === 'email' ? 'Please check your email address.'
          : err.code === 'min_adults' ? 'Our trips and tours need at least 2 adults.'
          : err.status === 429 ? 'Too many requests right now. Please wait a few minutes, or message us on WhatsApp.'
          : "We couldn't send your message. Please try again, or message us on WhatsApp.");
      });
  });

  show(0, false);
})();
