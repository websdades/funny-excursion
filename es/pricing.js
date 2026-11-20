// Precios: el ÚNICO lugar que sabe cómo se fija el precio de cada producto y cómo se calcula el total.
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || {
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // Mínimo para viajes privados

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const minAdultsFor = (d, type) => {
    const k = kind(d);
    if (k === 'activity') return 1;
    return safeType(d, type) === 'group' ? 1 : MIN_ADULTS;
  };
  const perText = (per) => (per === 'person' ? 'por persona' : 'por viaje');
  const L = (base) => FE.toLocal(base);
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "El total es para adultos. Confirmamos los precios de los niños con usted.";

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

  function transportChoices(d) {
    const t = transport(d);
    if (t.type !== 'options') return [];
    return [
      { key: 'group', label: 'Recogida en grupo', desc: 'Compartida con otros viajeros', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Transporte privado', desc: 'Su propio vehículo', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'Sin transporte', desc: "Lo organizaré yo mismo", base: 0, per: 'trip', from: false },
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

  function quote(d, sel) {
    sel = sel || {};
    const k = kind(d);
    const type = safeType(d, sel.type);
    const minAdults = minAdultsFor(d, type);
    const adults = Math.max(minAdults, parseInt(sel.adults, 10) || minAdults);
    const kids = Math.max(0, parseInt(sel.children, 10) || 0);
    const lines = [], notes = [];
    let local = 0, base = 0, approx = false, transportKey = '';

    if (k === 'trip') {
      const o = type === 'group' ? pr(d).group : pr(d).private;
      const u = L(o.amount);
      
      if (o.per === 'person') {
        const adultWord = adults === 1 ? 'adulto' : 'adultos';
        lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(u * adults) });
        local += u * adults; base += o.amount * adults;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        let adjustedU = u;
        let adjustedBase = o.amount;

        if (o.per === 'scaled') {
          adjustedU = Math.round(u * (adults / MIN_ADULTS));
          adjustedBase = Math.round(o.amount * (adults / MIN_ADULTS));
        } else {
          let extraAdults = Math.max(0, adults - MIN_ADULTS);
          let pricePerExtraPerson = u * 0.35;
          adjustedU = Math.round((u * MIN_ADULTS) + (pricePerExtraPerson * extraAdults));
          
          let baseExtraPerson = o.amount * 0.35;
          adjustedBase = Math.round((o.amount * MIN_ADULTS) + (baseExtraPerson * extraAdults));
        }

        lines.push({ label: `Tour privado (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU; 
        base += adjustedBase;
        
        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      const adultWord = adults === 1 ? 'adulto' : 'adultos';
      lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transporte', value: 'Gratis' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transporte', value: 'No incluido', muted: true });
        notes.push('El transporte no está incluido. Contáctenos y lo organizaremos.');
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
          if (t.private.from) { approx = true; notes.push(`El transporte privado comienza desde ${f(tu)}. Le confirmaremos el importe exacto.`); }
        } else {
          lines.push({ label: 'Transporte', value: 'No necesario', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'desde ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (aprox. ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'con recogida en grupo', private: 'con transporte privado', none: 'sin transporte' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `como viaje ${type === 'group' ? 'en grupo' : 'privado'} para ${whoText}`
      : `para ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      details: lines.map((l) => `${l.label}: ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, minAdultsFor, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();