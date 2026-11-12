// ============================================
// FUNNY EXCURSIONS — Buchungsskript (Deutsche Version)
// ============================================
(function () {
  'use strict';

  const ENDPOINT = '../booking.php';
  const WA = '212632902094';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pretty = (iso) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  const todayISO = () => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  };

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
        try { data = await res.json(); } catch (e) { }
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
    if (err.code === 'min_adults') return 'Für diesen Ausflug sind mindestens 2 Erwachsene erforderlich.';
    if (err.code === 'phone') return 'Bitte überprüfen Sie Ihre Telefonnummer.';
    if (err.code === 'email') return 'Bitte überprüfen Sie Ihre E-Mail-Adresse.';
    if (err.status === 429) return 'Zu viele Anfragen im Moment. Bitte warten Sie einige Minuten oder kontaktieren Sie uns über WhatsApp.';
    return 'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp.';
  };

  const ICON_BACK = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const ICON_WA = '<svg class="h-5 w-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  const STEP_NAMES = ['Ihre Kontaktdaten', 'Datum und Abholung', 'Überprüfung'];

  let root = null, getDetail = null, setDate = null, form = null;
  let cur = 0, sent = false, busy = false, autoDate = '';
  let mapInstance = null, mapMarker = null;

  const $ = (id) => document.getElementById(id);
  const fillAll = (sel, fn) => root.querySelectorAll(sel).forEach(fn);

  function build() {
    const dots = STEP_NAMES.map((n, i) =>
      `<li data-dot class="flex items-center gap-2"><span class="dot grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-sm font-bold text-slate2">${i + 1}</span><span class="name hidden text-sm font-semibold sm:inline">${n}</span></li>` +
      (i < STEP_NAMES.length - 1 ? '<li data-line class="h-0.5 min-w-[1.5rem] flex-1 rounded bg-line" aria-hidden="true"></li>' : '')).join('');

    root.innerHTML = `
<section class="bg-white" aria-labelledby="ckHeading">
  <div class="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pt-8">
    <button type="button" data-checkout-back class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate2 transition-colors hover:text-ink">${ICON_BACK} Zurück zu den Reisedetails</button>
    <h1 id="ckHeading" tabindex="-1" class="mt-4 font-display text-3xl font-bold tracking-tight outline-none sm:text-4xl">Schließen Sie Ihre Buchung ab</h1>
    <p id="ckIntro" class="mt-2 text-slate2">Drei kurze Schritte. Keine Online-Zahlung erforderlich.</p>

    <div class="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">

      <div class="order-2 lg:order-1 lg:col-span-7">
        <div id="ckFormCard" class="rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-line sm:p-8">
          <form id="bkForm" novalidate>
            <ol class="flex items-center gap-3" aria-label="Buchungsfortschritt">${dots}</ol>

            <div data-bk="0" class="step-pane mt-8">
              <h2 class="font-display text-2xl font-bold tracking-tight">Ihre Kontaktdaten</h2>
              <p class="mt-1 text-sm text-slate2">Damit wir Ihre Buchung persönlich mit Ihnen bestätigen können.</p>
              <div class="mt-5 grid gap-5">
                <div><label class="lbl" for="bkName">Vollständiger Name *</label><input class="field" id="bkName" type="text" autocomplete="name" maxlength="100" placeholder="Max Mustermann" required></div>
                <div class="grid gap-5 sm:grid-cols-2">
                  <div><label class="lbl" for="bkEmail">E-Mail *</label><input class="field" id="bkEmail" type="email" autocomplete="email" maxlength="120" placeholder="max@beispiel.de" required></div>
                  <div><label class="lbl" for="bkPhone">Telefon / WhatsApp *</label><input class="field" id="bkPhone" type="tel" autocomplete="tel" maxlength="40" placeholder="+49 170 1234567" required></div>
                </div>
              </div>
            </div>

            <div data-bk="1" class="step-pane mt-8" hidden>
              <h2 class="font-display text-2xl font-bold tracking-tight">Datum und Abholort</h2>
              <p class="mt-1 text-sm text-slate2">Geben Sie Ihr Reisedatum an und wählen Sie Ihren genauen Abholort auf der Karte unten aus.</p>
              <div class="mt-5 grid gap-5">
                <div><label class="lbl" for="bkDate">Reisedatum *</label><input class="field" id="bkDate" type="date" required></div>
                
                <div>
                  <label class="lbl" for="bkPickup">Abholort * (Auf der Karte auswählen)</label>
                  <div id="interactive-pickup-map" style="width: 100%; height: 280px; border-radius: 12px; border: 1px solid #cbd5e1; margin-top: 6px; margin-bottom: 8px; z-index: 5;"></div>
                  <input class="field" id="bkPickup" type="text" required readonly placeholder="Klicken Sie auf die Karte oben, um den Standort zu wählen" style="background-color: #f8fafc; cursor: not-allowed;">
                </div>

                <div>
                  <label class="lbl" for="bkMap">Google Maps-Link <span class="font-normal text-slate2">(Automatisch generiert)</span></label>
                  <input class="field" id="bkMap" type="url" readonly placeholder="Wird automatisch von der Karte übernommen" style="background-color: #f8fafc; cursor: not-allowed;">
                </div>

                <div><label class="lbl" for="bkNotes">Zusätzliche Hinweise? <span class="font-normal text-slate2">(optional)</span></label><textarea class="field" id="bkNotes" maxlength="1500" placeholder="Ernährungswünsche, Alter der Kinder, Ankunftszeit..."></textarea></div>
              </div>
            </div>

            <div data-bk="2" class="step-pane mt-8" hidden>
              <h2 class="font-display text-2xl font-bold tracking-tight">Überprüfung und Absenden</h2>
              <p class="mt-1 text-sm text-slate2">Überprüfen Sie Ihre Angaben. Sie können vor dem Absenden noch Änderungen vornehmen.</p>
              <div id="bkReview" class="mt-5 space-y-4"></div>
              <p class="mt-5 text-sm leading-relaxed text-slate2">Keine Online-Zahlung erforderlich. Wir bestätigen alle Details persönlich mit Ihnen.</p>
              <div style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden" aria-hidden="true"><label>Dieses Feld leer lassen <input type="text" id="bkWebsite" tabindex="-1" autocomplete="off"></label></div>
              <div id="bkError" role="alert" hidden class="mt-5 rounded-2xl bg-brand-50 p-4 text-sm">
                <p id="bkErrorText" class="font-semibold text-ink"></p>
                <a id="bkErrorWa" href="#" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold ring-1 ring-line hover:ring-ink">${ICON_WA} Stattdessen über WhatsApp senden</a>
              </div>
            </div>

            <div class="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <button type="button" id="bkPrev" class="invisible rounded-full px-6 py-3 font-semibold ring-2 ring-ink/15 transition-colors hover:bg-mist">Zurück</button>
              <button type="button" id="bkNext" class="rounded-full bg-ink px-8 py-3 font-semibold text-white transition-colors hover:bg-brand">Weiter</button>
              <button type="submit" id="bkSubmit" hidden class="cta-mode rounded-full px-8 py-3.5 font-semibold disabled:opacity-60">Buchungsanfrage absenden</button>
            </div>
          </form>
        </div>

        <div id="bkDone" hidden class="rounded-3xl bg-white p-8 text-center shadow-xl shadow-black/5 ring-1 ring-line sm:p-12">
          <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sun text-ink"><svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
          <h2 class="mt-5 font-display text-3xl font-bold tracking-tight">Buchungsanfrage gesendet</h2>
          <p id="bkRefLine" class="mt-2 text-lg" hidden>Ihre Buchungsreferenz: <strong id="bkRef"></strong></p>
          <p class="mx-auto mt-3 max-w-md leading-relaxed text-slate2">Vielen Dank! Wir werden uns in Kürze mit Ihnen in Verbindung setzen, um alle Details zu bestätigen.</p>
          <div class="mt-7 flex flex-wrap justify-center gap-3">
            <a id="bkDoneWa" href="#" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold ring-2 ring-ink/15 hover:bg-mist">${ICON_WA} Über WhatsApp kontaktieren</a>
            <button type="button" data-checkout-back class="rounded-full bg-brand px-8 py-3 font-semibold text-white hover:bg-brand-600">Zurück zum Ausflug</button>
          </div>
        </div>
      </div>

      <div class="order-1 lg:order-2 lg:col-span-5">
        <div class="ticket lg:sticky lg:top-24" aria-label="Ihre Buchung">
          <div class="ticket-top bg-white p-6 pb-8">
            <div class="flex gap-4">
              <img data-ck-thumb alt="" class="h-20 w-20 shrink-0 rounded-2xl bg-mist object-cover">
              <div class="min-w-0"><p class="text-xs text-slate2">Ihre Buchung</p><p data-ck-title class="mt-0.5 font-display text-lg font-bold leading-snug"></p></div>
            </div>
            <dl data-ck-rows class="mt-5 space-y-3 text-sm"></dl>
          </div>
          <div class="ticket-bottom bg-mist p-6 pt-8">
            <div class="flex items-end justify-between gap-4"><p class="text-sm text-slate2">Geschätzte Gesamtsumme</p><p data-ck-total class="font-display text-3xl font-bold leading-none"></p></div>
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

  function initMapIfNeeded() {
    setTimeout(() => {
      if ($('interactive-pickup-map') && !mapInstance && typeof L !== 'undefined') {
        mapInstance = L.map('interactive-pickup-map').setView([31.6295, -7.9811], 13);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=cb1_49p9_1_e1ac0887eaa65f424499a59d', {
          attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
          maxZoom: 20
        }).addTo(mapInstance);

        if (typeof GeoSearch !== 'undefined' && GeoSearch.OpenStreetMapProvider) {
          const provider = new GeoSearch.OpenStreetMapProvider({
            params: { 'accept-language': 'de,en,fr,ar', countrycodes: 'ma' }
          });
          const searchControl = new GeoSearch.GeoSearchControl({
            provider: provider,
            style: 'bar',
            showMarker: false,
            autoClose: true,
            searchLabel: 'Hotel, Riad oder Viertel suchen...'
          });
          mapInstance.addControl(searchControl);
        }

        function updateLocation(lat, lng) {
          lat = parseFloat(lat).toFixed(6);
          lng = parseFloat(lng).toFixed(6);

          if (mapMarker) { mapInstance.removeLayer(mapMarker); }
          mapMarker = L.marker([lat, lng]).addTo(mapInstance);

          const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
          
          $('bkPickup').value = mapsUrl;
          if ($('bkMap')) { $('bkMap').value = mapsUrl; }
        }

        mapInstance.on('click', function(e) {
          updateLocation(e.latlng.lat, e.latlng.lng);
        });

        mapInstance.on('geosearch/showlocation', function(result) {
          updateLocation(result.location.y, result.location.x);
        });
      } else if (mapInstance) {
        mapInstance.invalidateSize();
      }
    }, 200);
  }

  function renderSummary() {
    const d = getDetail(), date = $('bkDate').value;
    const row = (k, v, muted) => `<div class="flex items-baseline justify-between gap-4"><dt class="text-slate2">${k}</dt><dd class="text-right font-semibold ${muted ? 'font-normal text-slate2' : ''}">${v}</dd></div>`;
    const rows = [];
    if (d.styleRow) rows.push(row(d.styleRow[0], esc(d.styleRow[1])));
    rows.push(row('Datum', date ? esc(pretty(date)) : 'In Schritt 2 auswählen', !date));
    d.lines.forEach((l) => rows.push(row(esc(l.label), esc(l.value), l.muted)));
    fillAll('[data-ck-rows]', (el) => { el.innerHTML = rows.join(''); });
    fillAll('[data-ck-total]', (el) => { el.textContent = d.totalText; });
    fillAll('[data-ck-title]', (el) => { el.textContent = d.title; });
    
    fillAll('[data-ck-thumb]', (el) => {
      if (d && d.image) {
        el.src = d.image;
      }
      if (d && d.fallback) {
        el.dataset.fallback = d.fallback;
      }
      el.alt = d && d.title ? d.title : 'Illustration der Reise';
    });
  }

  function show(n, focus) {
    cur = n;
    form.querySelectorAll('[data-bk]').forEach((p) => { p.hidden = parseInt(p.dataset.bk, 10) !== cur; });
    
    if (cur === 1) {
      setTimeout(() => {
        initMapIfNeeded();
        if (mapInstance) {
          mapInstance.invalidateSize();
        }
      }, 150);
    }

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
    }
  }

  function stepValid(i) {
    const pane = form.querySelector(`[data-bk="${i}"]`);
    if (i === 1) {
      if (!$('bkPickup').value) {
        alert('Bitte wählen Sie Ihren Abholort auf der Karte aus.');
        return false;
      }
    }
    for (const f of pane.querySelectorAll('input:not([readonly]), textarea')) {
      if (!f.checkValidity()) { f.reportValidity(); return false; }
    }
    return true;
  }

  function next() { if (stepValid(cur) && cur < 2) show(cur + 1, true); }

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
      </div>
      <div class="rounded-2xl p-5 ring-1 ring-line">
        <div class="flex items-start justify-between gap-3"><p class="font-semibold">Ihre Kontaktdaten</p><button type="button" data-bk-edit="0" class="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">Bearbeiten</button></div>
        <dl class="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          ${item('Name', esc(v.name))}${item('Telefon / WhatsApp', esc(v.phone))}
          <div class="sm:col-span-2">${item('E-Mail', esc(v.email))}</div>
        </dl>
      </div>
      <div class="rounded-2xl p-5 ring-1 ring-line">
        <div class="flex items-start justify-between gap-3"><p class="font-semibold">Datum und Abholung</p><button type="button" data-bk-edit="1" class="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">Bearbeiten</button></div>
        <dl class="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          ${item('Reisedatum', esc(pretty(v.date)))}
          ${item('Google Maps-Link zur Abholung', `<a href="${esc(v.map)}" target="_blank" class="text-brand underline">${esc(v.map)}</a>`)}
        </dl>
      </div>`;
  }

  function whatsappText(v, ref) {
    const d = getDetail();
    return `Hallo! ${ref ? `Ich habe gerade die Buchungsanfrage ${ref} gesendet. ` : ''}Ich möchte "${d.title}" für den ${pretty(v.date)} buchen. Name: ${v.name}. Telefon: ${v.phone}. Google Maps-Link: ${v.map}`;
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
      travel_style: d.kind === 'trip' ? d.type : '',
      booking_date: pretty(v.date),
      adults_count: d.adults, children_count: d.children,
      pickup_location: v.pickup, pickup_map_link: v.map, notes: v.notes,
      estimated_total: d.totalFull, page_url: d.pageUrl,
      website: $('bkWebsite').value,
    };
    busy = true;
    const btn = $('bkSubmit'), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Wird gesendet…';
    $('bkError').hidden = true;
    try {
      const res = await send(payload);
      sent = true;
      $('ckFormCard').hidden = true;
      $('bkDone').hidden = false;
      $('ckHeading').textContent = 'Vielen Dank!';
      $('ckIntro').hidden = true;
      $('bkRefLine').hidden = !res.reference;
      $('bkRef').textContent = res.reference || '';
      $('bkDoneWa').href = waLink(whatsappText(v, res.reference));
      window.scrollTo(0, 0);
    } catch (err) {
      $('bkErrorText').textContent = errorText(err);
      $('bkErrorWa').href = waLink(whatsappText(v, ''));
      $('bkError').hidden = false;
    } finally {
      busy = false; btn.disabled = false; btn.textContent = label;
    }
  }

  function begin(container, detailFn, dateFn) {
    getDetail = detailFn; setDate = dateFn;
    if (!root || root !== container || !form) { root = container; build(); cur = 0; sent = false; autoDate = ''; }
    const d = getDetail();
    const date = $('bkDate');
    date.min = todayISO();
    if (d.date && (!date.value || date.value === autoDate)) { date.value = d.date; autoDate = d.date; }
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
