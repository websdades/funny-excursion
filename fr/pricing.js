// Tarification : l'unique endroit qui définit le prix de chaque produit et calcule le total.
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || {
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // Minimum pour les voyages privés

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const minAdultsFor = (d, type) => {
    const k = kind(d);
    if (k === 'activity') return 1;
    return safeType(d, type) === 'group' ? 1 : MIN_ADULTS;
  };
  const perText = (per) => (per === 'person' ? 'par personne' : 'par voyage');
  const L = (base) => FE.toLocal(base);
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "Le total est pour les adultes. Nous confirmons les prix pour enfants avec vous.";

  function headline(d, type) {
    if (kind(d) === 'activity') return { base: pr(d).person, per: 'person' };
    const safe = safeType(d, type);
    const o = safe === 'group' ? pr(d).group : pr(d).private;
    return { base: o.amount, per: safe === 'group' ? 'person' : o.per };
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
      { key: 'group', label: 'Prise en charge en groupe', desc: 'Partagée avec d\'autres voyageurs', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Transport privé', desc: 'Votre propre véhicule', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'Pas de transport nécessaire', desc: "Je m'en occupe moi-même", base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transport gratuit';
    if (t.type === 'contact') return 'Transport sur demande';
    if (t.type === 'options') return `Prise en charge à partir de ${f(L(t.group.amount))} par personne`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'adulte' : 'adultes'}` + (c > 0 ? ` et ${c} ${c === 1 ? 'enfant' : 'enfants'}` : '');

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
      const adultWord = adults === 1 ? 'adulte' : 'adultes';

      if (type === 'group' || o.per === 'person') {
        const lineLocal = u * adults;
        const lineBase = o.amount * adults;
        lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(lineLocal) });
        local += lineLocal;
        base += lineBase;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        let adjustedU = u;
        let adjustedBase = o.amount;

        if (o.per === 'scaled') {
          adjustedU = Math.round(u * (adults / MIN_ADULTS));
          adjustedBase = Math.round(o.amount * (adults / MIN_ADULTS));
        } else {
          const extraAdults = Math.max(0, adults - MIN_ADULTS);
          const pricePerExtraPerson = u * 0.35;
          adjustedU = Math.round((u * MIN_ADULTS) + (pricePerExtraPerson * extraAdults));

          const baseExtraPerson = o.amount * 0.35;
          adjustedBase = Math.round((o.amount * MIN_ADULTS) + (baseExtraPerson * extraAdults));
        }

        lines.push({ label: `Circuit privé (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU;
        base += adjustedBase;

        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      const adultWord = adults === 1 ? 'adulte' : 'adultes';
      lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);

      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transport', value: 'Gratuit' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transport', value: 'Non inclus', muted: true });
        notes.push('Le transport n\'est pas inclus. Contactez-nous et nous l\'organiserons.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Prise en charge en groupe : ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Transport privé', value: (t.private.from ? 'à partir de ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`Le transport privé commence à ${f(tu)}. Nous vous confirmerons le montant exact.`); }
        } else {
          lines.push({ label: 'Transport', value: 'Non requis', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'à partir de ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (environ ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'avec prise en charge en groupe', private: 'avec transport privé', none: 'sans transport' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `en voyage ${type === 'group' ? 'en groupe' : 'privé'} pour ${whoText}`
      : `pour ${whoText}${tWords ? ' ' + tWords : ''}`;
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