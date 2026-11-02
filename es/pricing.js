// Precios y lógica de cálculo para Funny Excursions (Versión en Español).
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || { // Red de seguridad si currency.js no está cargado: muestra los números en dólares
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // Cada viaje, tour y actividad requiere al menos 2 adultos

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const perText = (per) => (per === 'person' ? 'por persona' : 'por viaje');
  const L = (base) => FE.toLocal(base); // Cantidad de la tabla -> moneda del visitante, redondeada
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "El total es para adultos. Confirmaremos los precios de los niños contigo.";

  // ── Lo que muestra la tarjeta / ticket como precio ──
  function headline(d, type) {
    if (kind(d) === 'activity') return { base: pr(d).person, per: 'person' };
    const o = safeType(d, type) === 'group' ? pr(d).group : pr(d).private;
    return { base: o.amount, per: o.per };
  }
  function headlineText(d, type) {
    const h = headline(d, type);
    return { text: f(L(h.base)), per: perText(h.per), perKey: h.per };
  }
  const sortKey = (d, type) => headline(d, type).base;

  // ── Transporte (actividades) ──
  function transportChoices(d) {
    const t = transport(d);
    if (t.type !== 'options') return [];
    return [
      { key: 'group', label: 'Recogida en grupo', desc: 'Compartido con otros viajeros', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Transporte privado', desc: 'Tu propio vehículo', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'No necesito transporte', desc: "Lo organizaré por mi cuenta", base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transporte gratuito';
    if (t.type === 'contact') return 'Transporte bajo petición';
    if (t.type === 'options') return `Recogida en grupo desde ${f(L(t.group.amount))} por persona`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'adulto' : 'adultos'}` + (c > 0 ? ` y ${c} ${c === 1 ? 'niño' : 'niños'}` : '');

  // ── El presupuesto: cada línea, el total y las notas. sel = { type, adults, children, transport } ──
  function quote(d, sel) {
    sel = sel || {};
    const adults = Math.max(MIN_ADULTS, parseInt(sel.adults, 10) || MIN_ADULTS);
    const kids = Math.max(0, parseInt(sel.children, 10) || 0);
    const type = safeType(d, sel.type);
    const k = kind(d);
    const lines = [], notes = [];
    let local = 0, base = 0, approx = false, transportKey = '';

    if (k === 'trip') {
      const o = type === 'group' ? pr(d).group : pr(d).private;
      const u = L(o.amount);
      if (o.per === 'person') {
        lines.push({ label: `${adults} adultos × ${f(u)}`, value: f(u * adults) });
        local += u * adults; base += o.amount * adults;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        // تعديل حساب السعر للرحلات الخاصة (Private) ليتفاعل مع عدد الأشخاص
        let privateMultiplier = 1;
        if (adults > MIN_ADULTS) {
          privateMultiplier = 1 + ((adults - MIN_ADULTS) * 0.25); // نسبة الزيادة لكل شخص إضافي فوق الحد الأدنى
        }

        const adjustedU = Math.round(u * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));
        const adjustedBase = Math.round(o.amount * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));

        lines.push({ label: `Viaje privado (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU; 
        base += adjustedBase;
        
        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      lines.push({ label: `${adults} adultos × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transporte', value: 'Gratuito' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transporte', value: 'No incluido', muted: true });
        notes.push('El transporte no está incluido. Contáctanos y lo organizaremos.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Recogida en grupo: ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Transporte privado', value: (t.private.from ? 'desde ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`El transporte privado comienza desde ${f(tu)}. Confirmaremos el importe exacto contigo.`); }
        } else {
          lines.push({ label: 'Transporte', value: 'No necesario', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'desde ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (aprox. ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'con transporte de recogida en grupo', private: 'con transporte privado', none: 'sin transporte' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `como un viaje ${type === 'group' ? 'en grupo' : 'privado'} para ${whoText}`
      : `para ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      // Texto plano para el correo de reserva
      details: lines.map((l) => `${l.label}: ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();