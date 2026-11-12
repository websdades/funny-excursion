// Formulario de contacto y reservas (Versión en español)
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  if (!form) return;

  const D = window.destData || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MIN_TRIP_PEOPLE = 2;
  // Activities (priced per person) can be booked by 1 person; trips and tours need 2
  const minFor = (item) => (item && window.FE_PRICING && window.FE_PRICING.kind(item) === 'activity' ? 1 : MIN_TRIP_PEOPLE);

  const GROUPS = [
    ['Excursiones de un día desde Marrakech', ['essaouira', 'ourika', 'troisvallees', 'imlil', 'aitbenhaddou', 'ouzoud', 'agadir', 'safran', 'agafay']],
    ['Tours al desierto desde Marrakech', ['ouarzazate2', 'zagora2', 'merzouga3', 'fes4', 'chegaga5']],
    ['Actividades en Marrakech', ['citytour', 'historictour', 'fantasia', 'camelride', 'quad', 'buggy', 'agafaycombo', 'agafaylunch', 'balloon', 'horseback', 'parachute']],
  ];

  const select = $('interest');
  const other = [...select.options].find((o) => /Otros \/ Aún no decidido|Otro/i.test(o.textContent));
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
  addGroup('Transporte', [{ value: 'Traslado de Aeropuerto' }, { value: 'Alquiler de coche con conductor' }]);

  const params = new URLSearchParams(location.search);
  const tripId = params.get('trip');
  const d = D[tripId];
  const FP = window.FE_PRICING;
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

  let autoMsg = '';
  let tripCtx = { transport: '', details: '' };

  function applyTrip() {
    const q = FP.quote(d, { type, adults: people || minFor(d), children: 0, transport: params.get('transport') });
    $('travel_style').value = q.kind === 'trip' ? q.type : '';
    $('estimated_total').value = people ? q.totalFull : '';
    tripCtx = { transport: q.transport, details: people ? q.details : '' };

    const pretty = date ? new Date(date + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const bits = [];
    if (q.kind === 'trip') bits.push(q.type === 'group' ? 'Viaje en grupo' : 'Viaje privado');
    if (people) bits.push(`${people} ${people === 1 ? 'adulto' : 'adultos'}`);
    if (pretty) bits.push(pretty);
    if (people) bits.push(`total estimado ${q.totalLabel}`);

    const box = $('requestSummary');
    box.innerHTML = `<p class="text-sm font-semibold text-ink/70">Tu solicitud</p>
      <p class="mt-1 font-display text-lg font-bold leading-snug">${esc(d.title)}</p>
      <p class="mt-1 text-sm text-ink/80">${esc(bits.join(', '))}</p>
      <a href="trip.html?id=${encodeURIComponent(tripId)}${q.kind === 'trip' ? '&type=' + q.type : ''}" class="mt-2 inline-block text-sm font-semibold underline underline-offset-4 hover:text-brand">Modificar el viaje o las opciones</a>`;
    box.hidden = false;

    const msg = $('message');
    const text = `¡Hola! Me gustaría reservar "${d.title}"` + (people ? ` ${q.requestText}` : '') +
      (pretty ? ` para el ${pretty}` : '') + '.' + (people ? ` Total estimado: ${q.totalFull}.` : '');
    if (!msg.value.trim() || msg.value === autoMsg) msg.value = text;
    autoMsg = text;
  }
  if (d && FP) {
    applyTrip();
    window.addEventListener('fe:currency', applyTrip);
  }

  const peopleInput = $('people'), peopleHint = $('peopleHint');
  function syncPeopleRule() {
    const opt = select.options[select.selectedIndex];
    const isTrip = !!(opt && opt.dataset.id);
    const v = parseInt(peopleInput.value, 10);
    const minP = isTrip ? minFor(D[opt.dataset.id]) : 1;
    peopleInput.min = minP;
    peopleInput.placeholder = isTrip ? `Mínimo ${minP}` : 'ej. 2';
    peopleHint.hidden = !isTrip || minP < 2;
    peopleInput.setCustomValidity(isTrip && peopleInput.value !== '' && v < minP
      ? `Nuestras excursiones y tours requieren al menos ${minP} adultos.` : '');
  }
  select.addEventListener('change', syncPeopleRule);
  peopleInput.addEventListener('input', syncPeopleRule);
  syncPeopleRule();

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

  const errBox = $('formError');
  const showError = (text) => { errBox.querySelector('[data-text]').textContent = text; errBox.hidden = false; errBox.scrollIntoView({ block: 'nearest' }); };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cur < panes.length - 1) { goNext(); return; }
    for (let i = 0; i < panes.length; i++) {
      if (!stepIsValid(i)) { show(i, false); stepIsValid(i); return; }
    }
    if (!window.FE_BOOKING) { showError('El servicio de reservas no se ha podido cargar. Por favor, actualiza la página o contáctanos por WhatsApp.'); return; }

    const opt = select.options[select.selectedIndex];
    const adults = parseInt($('people').value, 10) || 0;
    const tripChosen = opt && opt.dataset.id ? opt.dataset.id : '';
    const when = $('date').value;
    const payload = {
      request_type: 'inquiry',
      customer_name: $('name').value.trim(),
      customer_phone: $('phone').value.trim(),
      customer_email: $('email').value.trim(),
      trip_id: tripChosen && adults >= minFor(D[tripChosen]) ? tripChosen : '',
      trip_destination: select.value,
      travel_style: $('travel_style').value,
      booking_date: when ? new Date(when + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
      adults_count: adults || '',
      notes: $('message').value.trim(),
      estimated_total: $('estimated_total').value,
      transport_choice: tripCtx.transport,
      price_details: tripCtx.details,
      page_url: location.href,
      website: form.elements.website ? form.elements.website.value : '',
    };

    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Enviando...';
    errBox.hidden = true;

    window.FE_BOOKING.send(payload)
      .then(() => {
        submit.textContent = '¡Mensaje enviado!';
        setTimeout(() => { location.href = 'thank-you.html'; }, 900);
      })
      .catch((err) => {
        console.error('Error en el envío:', err);
        submit.disabled = false;
        submit.textContent = label;
        showError(err.code === 'phone' ? 'Por favor, verifica tu número de teléfono.'
          : err.code === 'email' ? 'Por favor, verifica tu correo electrónico.'
          : err.code === 'min_adults' ? 'Nuestras excursiones y tours requieren al menos 2 adultos.'
          : err.status === 429 ? 'Demasiadas solicitudes por el momento. Espera unos minutos o escríbenos por WhatsApp.'
          : "No se ha podido enviar el mensaje. Inténtalo de nuevo o contáctanos por WhatsApp.");
      });
  });

  show(0, false);
})();