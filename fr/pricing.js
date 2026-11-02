// Pricing: the ONE place that knows how each product is priced and how a total is worked out (FR).
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || {
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // Minimum 2 adultes pour les excursions et activités

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const perText = (per) => (per === 'person' ? 'par personne' : 'par voyage');
  const L = (base) => FE.toLocal(base);
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "Le total indiqué concerne les adultes. Nous confirmerons les tarifs des enfants avec vous.";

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
      { key: 'group', label: 'Ramassage en groupe', desc: 'Partagé avec d\'autres voyageurs', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Transport privé', desc: 'Votre propre véhicule', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'Aucun transport nécessaire', desc: 'Je m\'organise par moi-même', base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transport gratuit';
    if (t.type === 'contact') return 'Transport sur demande';
    if (t.type === 'options') return `Ramassage en groupe dès ${f(L(t.group.amount))} par personne`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'adulte' : 'adultes'}` + (c > 0 ? ` et ${c} ${c === 1 ? 'enfant' : 'enfants'}` : '');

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
        lines.push({ label: `${adults} adultes × ${f(u)}`, value: f(u * adults) });
        local += u * adults; base += o.amount * adults;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        // تصحيح وتعديل حساب السعر للرحلات الخاصة (Private) ليتفاعل مع عدد الأشخاص
        let privateMultiplier = 1;
        if (adults > MIN_ADULTS) {
          privateMultiplier = 1 + ((adults - MIN_ADULTS) * 0.25); // نسبة الزيادة لكل شخص إضافي فوق الحد الأدنى (يمكنك تعديلها)
        }

        const adjustedU = Math.round(u * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));
        const adjustedBase = Math.round(o.amount * (o.per === 'scaled' ? (adults / MIN_ADULTS) : privateMultiplier));

        lines.push({ label: `Voyage privé (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU; 
        base += adjustedBase;
        
        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      lines.push({ label: `${adults} adultes × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transport', value: 'Gratuit' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transport', value: 'Non inclus', muted: true });
        notes.push('Le transport n\'est pas inclus. Contactez-nous pour l\'organiser.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Ramassage en groupe : ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Transport privé', value: (t.private.from ? 'à partir de ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`Le transport privé commence à partir de ${f(tu)}. Nous confirmerons le montant exact avec vous.`); }
        } else {
          lines.push({ label: 'Transport', value: 'Non requis', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'à partir de ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (environ ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'avec ramassage en groupe', private: 'avec transport privé', none: 'sans transport' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `en tant que voyage ${type === 'group' ? 'en groupe' : 'privé'} pour ${whoText}`
      : `pour ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      details: lines.map((l) => `${l.label} : ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();