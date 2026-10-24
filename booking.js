// Booking: sends requests to booking.php, and draws the checkout (steps on the left, order summary
// on the right) INSIDE the trip page. No pop-up window.
//
//   FE_BOOKING.send(payload)                        -> posts JSON to booking.php (also used by the contact form)
//   FE_BOOKING.begin(container, getDetail, setDate) -> draws / refreshes the checkout in `container`
//   FE_BOOKING.refresh()                            -> redraw the summary (e.g. after a currency change)
//
// Load it after app.js and BEFORE trip-page.js / contact.js.
(function () {
  'use strict';

  // ═════════════════════════════════════════════════════════════════
  //  Where booking.php lives. Same folder as the site: leave as is.
  //  On another domain, write the full address, e.g. 'https://example.com/booking.php'
  //  (and add your site to 'allowed_origins' in booking-config.php).
  // ═════════════════════════════════════════════════════════════════
  const ENDPOINT = 'booking.php';
  const WA = '212632902094';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pretty = (iso) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  const todayISO = () => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  };

  // ───────────── talk to booking.php ─────────────
  function send(payload) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 25000);
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctl.signal,
    })
      .then(async (res) => {
        let data = {};
        try { data = await res.json(); } catch (e) { /* not JSON */ }
        if (!res.ok || data.status !== 'success') {
          const err = new Error(data.message || 'HTTP ' + res.status);
          err.code = data.code || ''; err.status = res.status;
          throw err;
        }
        return data;
      })
      .finally(() => clearTimeout(timer));
  }
  const errorText = (err) => {
    if (err.code === 'min_adults') return 'At least 2 adults are needed for this trip.';
    if (err.code === 'phone') return 'Please check your phone number.';
    if (err.code === 'email') return 'Please check your email address.';
    if (err.status === 429) return 'Too many requests right now. Please wait a few minutes, or send it on WhatsApp.';
    return "We couldn't send your request. Please try again, or send it on WhatsApp instead.";
  };

  // ───────────── the checkout ─────────────
  const ICON_BACK = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const ICON_WA = '<svg class="h-5 w-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  const STEP_NAMES = ['Your details', 'Date and pickup', 'Review'];

  let root = null, getDetail = null, setDate = null, form = null;
  let cur = 0, sent = false, busy = false, autoDate = '';
  const $ = (id) => document.getElementById(id);
  const fillAll = (sel, fn) => root.querySelectorAll(sel).forEach(fn);

  function build() {
    const dots = STEP_NAMES.map((n, i) =>
      `<li data-dot class="flex items-center gap-2"><span class="dot grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-sm font-bold text-slate2">${i + 1}</span><span class="name hidden text-sm font-semibold sm:inline">${n}</span></li>` +
      (i < STEP_NAMES.length - 1 ? '<li data-line class="h-0.5 min-w-[1.5rem] flex-1 rounded bg-line" aria-hidden="true"></li>' : '')).join('');

    root.innerHTML = `
<section class="bg-white" aria-labelledby="ckHeading">
  <div class="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pt-8">
    <button type="button" data-checkout-back class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate2 transition-colors hover:text-ink">${ICON_BACK} Back to trip details</button>
    <h1 id="ckHeading" tabindex="-1" class="mt-4 font-display text-3xl font-bold tracking-tight outline-none sm:text-4xl">Complete your booking</h1>
    <p id="ckIntro" class="mt-2 text-slate2">Three quick steps. No payment online.</p>

    <div class="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">

      <!-- steps -->
      <div class="order-2 lg:order-1 lg:col-span-7">
        <div id="ckFormCard" class="rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-line sm:p-8">
          <form id="bkForm" novalidate>
            <ol class="flex items-center gap-3" aria-label="Booking progress">${dots}</ol>

            <div data-bk="0" class="step-pane mt-8">
              <h2 class="font-display text-2xl font-bold tracking-tight">Your details</h2>
              <p class="mt-1 text-sm text-slate2">So we can confirm your booking with you.</p>
              <div class="mt-5 grid gap-5">
                <div><label class="lbl" for="bkName">Full name *</label><input class="field" id="bkName" type="text" autocomplete="name" maxlength="100" placeholder="John Doe" required></div>
                <div class="grid gap-5 sm:grid-cols-2">
                  <div><label class="lbl" for="bkEmail">Email *</label><input class="field" id="bkEmail" type="email" autocomplete="email" maxlength="120" placeholder="john@example.com" required></div>
                  <div><label class="lbl" for="bkPhone">Phone / WhatsApp *</label><input class="field" id="bkPhone" type="tel" autocomplete="tel" maxlength="40" placeholder="+44 7700 900123" required></div>
                </div>
              </div>
            </div>

            <div data-bk="1" class="step-pane mt-8" hidden>
              <h2 class="font-display text-2xl font-bold tracking-tight">Date and pickup</h2>
              <p class="mt-1 text-sm text-slate2">Tell us when you travel and where we pick you up.</p>
              <div class="mt-5 grid gap-5">
                <div><label class="lbl" for="bkDate">Travel date *</label><input class="field" id="bkDate" type="date" required></div>
                <div><label class="lbl" for="bkPickup">Pickup place *</label><input class="field" id="bkPickup" type="text" maxlength="300" placeholder="Hotel or riad name, or an address in Marrakech" required></div>
                <div><label class="lbl" for="bkMap">Google Maps link <span class="font-normal text-slate2">(optional)</span></label><input class="field" id="bkMap" type="url" maxlength="500" placeholder="https://maps.app.goo.gl/..."><p class="mt-1.5 text-xs text-slate2">In Google Maps, tap Share and paste the link here. It helps our driver find you.</p></div>
                <div><label class="lbl" for="bkNotes">Anything we should know? <span class="font-normal text-slate2">(optional)</span></label><textarea class="field" id="bkNotes" maxlength="1500" placeholder="Food needs, children's ages, arrival time..."></textarea></div>
              </div>
            </div>

            <div data-bk="2" class="step-pane mt-8" hidden>
              <h2 class="font-display text-2xl font-bold tracking-tight">Review and send</h2>
              <p class="mt-1 text-sm text-slate2">Check everything. You can still change anything.</p>
              <div id="bkReview" class="mt-5 space-y-4"></div>
              <p class="mt-5 text-sm leading-relaxed text-slate2">No payment online. We confirm the details with you first. By sending this request you agree to our <a href="privacy.html" class="font-semibold text-ink underline underline-offset-4">Privacy Policy</a>.</p>
              <div style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden" aria-hidden="true"><label>Leave this empty <input type="text" id="bkWebsite" tabindex="-1" autocomplete="off"></label></div>
              <div id="bkError" role="alert" hidden class="mt-5 rounded-2xl bg-brand-50 p-4 text-sm">
                <p id="bkErrorText" class="font-semibold text-ink"></p>
                <a id="bkErrorWa" href="#" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold ring-1 ring-line hover:ring-ink">${ICON_WA} Send on WhatsApp instead</a>
              </div>
            </div>

            <div class="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <button type="button" id="bkPrev" class="invisible rounded-full px-6 py-3 font-semibold ring-2 ring-ink/15 transition-colors hover:bg-mist">Back</button>
              <button type="button" id="bkNext" class="rounded-full bg-ink px-8 py-3 font-semibold text-white transition-colors hover:bg-brand">Continue</button>
              <button type="submit" id="bkSubmit" hidden class="cta-mode rounded-full px-8 py-3.5 font-semibold disabled:opacity-60">Send booking request</button>
            </div>
          </form>
        </div>

        <!-- after sending -->
        <div id="bkDone" hidden class="rounded-3xl bg-white p-8 text-center shadow-xl shadow-black/5 ring-1 ring-line sm:p-12">
          <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sun text-ink"><svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
          <h2 class="mt-5 font-display text-3xl font-bold tracking-tight">Booking request sent</h2>
          <p id="bkRefLine" class="mt-2 text-lg" hidden>Your reference: <strong id="bkRef"></strong></p>
          <p class="mx-auto mt-3 max-w-md leading-relaxed text-slate2">Thank you! We'll confirm the details with you within a few hours, by WhatsApp or email. For anything urgent, message us directly.</p>
          <div class="mt-7 flex flex-wrap justify-center gap-3">
            <a id="bkDoneWa" href="#" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ring-2 ring-ink/15 hover:bg-mist">${ICON_WA} Message us on WhatsApp</a>
            <button type="button" data-checkout-back class="rounded-full bg-brand px-8 py-3 font-semibold text-white hover:bg-brand-600">Back to the trip</button>
          </div>
        </div>
      </div>

      <!-- order summary: on top on phones, a sticky ticket on desktop -->
      <div class="order-1 lg:order-2 lg:col-span-5">
        <details class="rounded-2xl bg-white ring-1 ring-line lg:hidden">
          <summary class="flex cursor-pointer items-center justify-between gap-3 px-4 py-4"><span class="font-semibold">Your booking</span><span data-ck-total class="font-display text-xl font-bold"></span></summary>
          <div class="border-t border-line p-4">
            <p data-ck-title class="font-display text-lg font-bold leading-snug"></p>
            <dl data-ck-rows class="mt-4 space-y-3 text-sm"></dl>
            <p data-ck-notes class="mt-4 text-xs leading-relaxed text-slate2"></p>
            <button type="button" data-checkout-back class="mt-3 text-sm font-semibold underline underline-offset-4 hover:text-brand">Change trip options</button>
          </div>
        </details>

        <div class="ticket hidden lg:sticky lg:top-24 lg:block" aria-label="Your booking">
          <div class="ticket-top bg-white p-6 pb-8">
            <div class="flex gap-4">
              <img data-ck-thumb alt="" class="h-20 w-20 shrink-0 rounded-2xl bg-mist object-cover">
              <div class="min-w-0"><p class="text-xs text-slate2">Your booking</p><p data-ck-title class="mt-0.5 font-display text-lg font-bold leading-snug"></p></div>
            </div>
            <dl data-ck-rows class="mt-5 space-y-3 text-sm"></dl>
            <button type="button" data-checkout-back class="mt-5 text-sm font-semibold underline underline-offset-4 hover:text-brand">Change trip options</button>
          </div>
          <div class="ticket-bottom bg-mist p-6 pt-8">
            <div class="flex items-end justify-between gap-4"><p class="text-sm text-slate2">Estimated total</p><p data-ck-total class="font-display text-3xl font-bold leading-none"></p></div>
            <p data-ck-notes class="mt-3 text-xs leading-relaxed text-slate2"></p>
            <ul class="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-slate2">
              <li>No payment online</li><li>We confirm the details with you first</li><li>We reply within a few hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

    form = $('bkForm');
    $('bkPrev').addEventListener('click', () => { if (cur > 0) show(cur - 1, true); });
    $('bkNext').addEventListener('click', next);
    form.addEventListener('submit', (e) => { e.preventDefault(); if (cur < 2) next(); else submit(); });
    root.addEventListener('click', (e) => {
      const edit = e.target.closest('[data-bk-edit]');
      if (edit) show(parseInt(edit.dataset.bkEdit, 10), true);
    });
    $('bkDate').addEventListener('input', () => { autoDate = ''; if (setDate) setDate($('bkDate').value); renderSummary(); });
  }

  // ── order summary (both copies: phone + desktop) ──
  function renderSummary() {
    const d = getDetail(), date = $('bkDate').value;
    const row = (k, v, muted) => `<div class="flex items-baseline justify-between gap-4"><dt class="text-slate2">${k}</dt><dd class="text-right font-semibold ${muted ? 'font-normal text-slate2' : ''}">${v}</dd></div>`;
    const rows = [];
    if (d.styleRow) rows.push(row(d.styleRow[0], esc(d.styleRow[1])));
    rows.push(row('Date', date ? esc(pretty(date)) : 'Choose it in step 2', !date));
    d.lines.forEach((l) => rows.push(row(esc(l.label), esc(l.value), l.muted)));
    if (d.children > 0) rows.push(row(`${d.children} ${d.children === 1 ? 'child' : 'children'}`, 'Travelling with you', true));
    const notes = d.notes.slice();
    if (d.converted) notes.push('Converted at an approximate rate. We confirm the final amount with you.');
    fillAll('[data-ck-rows]', (el) => { el.innerHTML = rows.join(''); });
    fillAll('[data-ck-total]', (el) => { el.textContent = d.totalText; });
    fillAll('[data-ck-title]', (el) => { el.textContent = d.title; });
    fillAll('[data-ck-notes]', (el) => { el.textContent = notes.join(' '); el.hidden = !notes.length; });
    fillAll('[data-ck-thumb]', (el) => { el.src = d.image; el.dataset.fallback = d.fallback || ''; el.alt = d.title; });
    root.dataset.m = d.type;
  }

  function show(n, focus) {
    cur = n;
    form.querySelectorAll('[data-bk]').forEach((p) => { p.hidden = parseInt(p.dataset.bk, 10) !== cur; });
    form.querySelectorAll('[data-dot]').forEach((li, i) => {
      const dot = li.querySelector('.dot');
      dot.className = 'dot grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ' +
        (i < cur ? 'bg-brand text-white' : i === cur ? 'bg-ink text-white' : 'bg-mist text-slate2');
      dot.textContent = i < cur ? '✓' : String(i + 1);
      li.querySelector('.name').className = 'name hidden text-sm font-semibold sm:inline ' + (i > cur ? 'text-slate2' : 'text-ink');
      if (i === cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    form.querySelectorAll('[data-line]').forEach((ln, i) => { ln.className = 'h-0.5 min-w-[1.5rem] flex-1 rounded ' + (i < cur ? 'bg-brand' : 'bg-line'); });
    $('bkPrev').classList.toggle('invisible', cur === 0);
    $('bkNext').hidden = cur === 2;
    $('bkSubmit').hidden = cur !== 2;
    if (cur === 2) renderReview();
    if (focus) {
      const first = form.querySelector(`[data-bk="${cur}"] input:not([type=hidden]), [data-bk="${cur}"] textarea`);
      if (first && cur < 2) first.focus({ preventScroll: true });
      const top = form.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  function stepValid(i) {
    const pane = form.querySelector(`[data-bk="${i}"]`);
    if (i === 0) {
      const phone = $('bkPhone');
      phone.setCustomValidity(/\d{6,}/.test(phone.value.replace(/\D/g, '')) || !phone.value ? '' : 'Please enter a valid phone number.');
    }
    for (const f of pane.querySelectorAll('input, textarea')) {
      if (!f.checkValidity()) { f.reportValidity(); return false; }
    }
    return true;
  }
  function next() { if (stepValid(cur) && cur < 2) show(cur + 1, true); }

  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const val = (id) => $(id).value.trim();
  function values() {
    return { name: val('bkName'), email: val('bkEmail'), phone: val('bkPhone'), date: val('bkDate'), pickup: val('bkPickup'), map: val('bkMap'), notes: val('bkNotes') };
  }

  function renderReview() {
    const v = values(), d = getDetail();
    const item = (k, vv) => `<div><dt class="text-slate2">${k}</dt><dd class="break-words font-semibold">${vv}</dd></div>`;
    $('bkReview').innerHTML = `
      <div class="rounded-2xl bg-mist p-5">
        <p class="font-display text-lg font-bold leading-snug">${esc(d.title)}</p>
        <p class="mt-1 text-sm text-slate2">${esc(cap(d.requestText))}. Estimated total ${esc(d.totalText)}.</p>
      </div>
      <div class="rounded-2xl p-5 ring-1 ring-line">
        <div class="flex items-start justify-between gap-3"><p class="font-semibold">Your details</p><button type="button" data-bk-edit="0" class="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">Edit</button></div>
        <dl class="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          ${item('Name', esc(v.name))}${item('Phone / WhatsApp', esc(v.phone))}
          <div class="sm:col-span-2">${item('Email', esc(v.email))}</div>
        </dl>
      </div>
      <div class="rounded-2xl p-5 ring-1 ring-line">
        <div class="flex items-start justify-between gap-3"><p class="font-semibold">Date and pickup</p><button type="button" data-bk-edit="1" class="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">Edit</button></div>
        <dl class="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          ${item('Travel date', esc(pretty(v.date)))}
          ${item('Pickup', esc(v.pickup) + (v.map ? ' <span class="font-normal text-slate2">(map link added)</span>' : ''))}
          ${v.notes ? `<div class="sm:col-span-2">${item('Notes', esc(v.notes))}</div>` : ''}
        </dl>
      </div>`;
  }

  // The same request as a WhatsApp message (used if sending fails, and after success)
  function whatsappText(v, ref) {
    const d = getDetail();
    return `Hi! ${ref ? `I just sent booking request ${ref}. ` : ''}I'd like to book "${d.title}" ${d.requestText} on ${pretty(v.date)}. Estimated total: ${d.totalFull}. ` +
      `Name: ${v.name}. Phone: ${v.phone}. Email: ${v.email}. Pickup: ${v.pickup}${v.map ? ' (' + v.map + ')' : ''}.${v.notes ? ' Notes: ' + v.notes : ''}`;
  }
  const waLink = (text) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);

  async function submit() {
    if (busy) return;
    if (!stepValid(0)) { show(0, true); return; }
    if (!stepValid(1)) { show(1, true); return; }
    const v = values(), d = getDetail();
    const payload = {
      request_type: 'booking',
      customer_name: v.name, customer_phone: v.phone, customer_email: v.email,
      trip_id: d.id, trip_destination: d.title,
      travel_style: d.kind === 'trip' ? d.type : '',   // Private / Group (trips only)
      transport_choice: d.transport || '',            // activities: group / private / none
      price_details: d.priceDetails || '',            // every price line, as plain text for your email
      booking_date: pretty(v.date),
      adults_count: d.adults, children_count: d.children,
      pickup_location: v.pickup, pickup_map_link: v.map, notes: v.notes,
      estimated_total: d.totalFull, page_url: d.pageUrl,
      website: $('bkWebsite').value, // spam trap: stays empty for real visitors
    };
    busy = true;
    const btn = $('bkSubmit'), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…';
    $('bkError').hidden = true;
    try {
      const res = await send(payload);
      sent = true;
      $('ckFormCard').hidden = true;
      $('bkDone').hidden = false;
      $('ckHeading').textContent = 'Thank you!';
      $('ckIntro').hidden = true;
      $('bkRefLine').hidden = !res.reference;
      $('bkRef').textContent = res.reference || '';
      $('bkDoneWa').href = waLink(whatsappText(v, res.reference));
      window.scrollTo(0, 0);
      $('ckHeading').focus({ preventScroll: true });
    } catch (err) {
      $('bkErrorText').textContent = errorText(err);
      $('bkErrorWa').href = waLink(whatsappText(v, ''));
      $('bkError').hidden = false;
      $('bkError').scrollIntoView({ block: 'nearest' });
    } finally {
      busy = false; btn.disabled = false; btn.textContent = label;
    }
  }

  function resetAfterSent() {
    form.reset();
    $('ckFormCard').hidden = false; $('bkDone').hidden = true;
    $('ckHeading').textContent = 'Complete your booking'; $('ckIntro').hidden = false;
    sent = false; cur = 0; autoDate = '';
  }

  // Draw (or refresh) the checkout inside `container`.
  //   getDetail() -> the current trip + options (price in the visitor's currency)
  //   setDate(iso) -> called when the visitor picks a date here, so the trip page stays in sync
  function begin(container, detailFn, dateFn) {
    getDetail = detailFn; setDate = dateFn;
    if (!root || root !== container || !form) { root = container; build(); cur = 0; sent = false; autoDate = ''; }
    else if (sent) resetAfterSent();
    const d = getDetail();
    const date = $('bkDate');
    date.min = todayISO();
    if (d.date && (!date.value || date.value === autoDate)) { date.value = d.date; autoDate = d.date; }
    $('bkError').hidden = true;
    renderSummary();
    show(cur, false);
  }
  function refresh() {
    if (!root || !form || !getDetail) return;
    renderSummary();
    if (cur === 2 && !sent) renderReview();
  }
  function focusHeading() { const h = $('ckHeading'); if (h) h.focus({ preventScroll: true }); }

  window.FE_BOOKING = { endpoint: ENDPOINT, send, begin, refresh, focusHeading };
})();
