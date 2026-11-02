// Pricing: the ONE place that knows how each product is priced and how a total is worked out.
// Cards, the trip page, the checkout and the contact form all ask this file, so they always agree.
//
//   Excursions and desert tours:  Private = one price for the whole trip (or scaled). Group = a price per person.
//   Activities:                   a price per person, plus a transport choice (free, group pickup, private, or "contact us").
//
// The numbers live in destinations.js (they come from your price sheet).
// Needs currency.js loaded first.
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || { // safety net if currency.js is missing: show the numbers as dollars
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // every trip, tour and activity needs at least 2 adults

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const perText = (per) => (per === 'person' ? 'per person' : 'per trip');
  const L = (base) => FE.toLocal(base); // an amount from your sheet -> the visitor's currency, rounded
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "The total is for adults. We confirm children's prices with you.";

  // ── what a card / the ticket shows as the price ──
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

  // ── transport (activities) ──
  function transportChoices(d) {
    const t = transport(d);
    if (t.type !== 'options') return [];
    return [
      { key: 'group', label: 'Group pickup', desc: 'Shared with other travelers', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Private transport', desc: 'Your own vehicle', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'No transport needed', desc: "I'll arrange it myself", base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transport free';
    if (t.type === 'contact') return 'Transport on request';
    if (t.type === 'options') return `Group pickup from ${f(L(t.group.amount))} per person`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'adult' : 'adults'}` + (c > 0 ? ` and ${c} ${c === 1 ? 'child' : 'children'}` : '');

  // ── the quote: every line, the total, and the notes. sel = { type, adults, children, transport } ──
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
        // حساب السعر بالنسبة للشخص الواحد
        lines.push({ label: `${adults} adults × ${f(u)}`, value: f(u * adults) });
        local += u * adults; base += o.amount * adults;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        
        let privateMultiplier = 1;
        if (adults > MIN_ADULTS) {
        
          privateMultiplier = 1 + ((adults - MIN_ADULTS) * 0.25); 
        }

        const adjustedU = Math.round(u * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));
        const adjustedBase = Math.round(o.amount * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));

        lines.push({ label: `Private trip (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU; 
        base += adjustedBase;
        
        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      lines.push({ label: `${adults} adults × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transport', value: 'Free' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transport', value: 'Not included', muted: true });
        notes.push('Transport is not included. Contact us and we will arrange it.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Group pickup: ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Private transport', value: (t.private.from ? 'from ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`Private transport starts from ${f(tu)}. We confirm the exact amount with you.`); }
        } else {
          lines.push({ label: 'Transport', value: 'Not needed', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'from ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (about ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'with group pickup transport', private: 'with private transport', none: 'without transport' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `as a ${type} trip for ${whoText}`
      : `for ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      // plain text for the booking email
      details: lines.map((l) => `${l.label}: ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();