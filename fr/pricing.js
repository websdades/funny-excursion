// Tarification : l'unique endroit qui gère le calcul des prix pour chaque produit (Version française).
// Cartes, page du circuit, formulaire de réservation et contact s'appuient tous sur ce fichier.
//
//   Excursions et circuits désert : Privé = un prix pour l'ensemble du trajet. Groupe = un prix par personne.
//   Activités : un prix par personne + une option de transport (gratuit, prise en charge groupe, privé, ou sur demande).
//
// Nécessite currency.js chargé au préalable.
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || { // Filet de sécurité si currency.js est absent
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => '$' + Math.round(n), baseText: (n) => '$' + Math.round(n) + ' USD',
  };
  const MIN_ADULTS = 2; // Chaque excursion, circuit ou activité nécessite au moins 2 adultes

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const perText = (per) => (per === 'person' ? 'par personne' : 'par trajet');
  const L = (base) => FE.toLocal(base); // Montant de la grille -> Devise du visiteur arrondie
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "Le total indiqué concerne les adultes. Nous confirmerons les tarifs enfants avec vous.";

  // ── Ce qu'affiche une carte ou le ticket comme tarif ──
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

  // ── Transport (Activités) ──
  function transportChoices(d) {
    const t = transport(d);
    if (t.type !== 'options') return [];
    return [
      { key: 'group', label: 'Prise en charge groupe', desc: 'Partagé avec d\'autres voyageurs', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Transport privé', desc: 'Votre propre véhicule', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'Sans transport', desc: 'Je m\'en occupe moi-même', base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transport inclus';
    if (t.type === 'contact') return 'Transport sur demande';
    if (t.type === 'options') return `Prise en charge groupe dès ${f(L(t.group.amount))} par personne`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'adulte' : 'adultes'}` + (c > 0 ? ` et ${c} ${c === 1 ? 'enfant' : 'enfants'}` : '');

  // ── Calcul du devis : lignes, total et notes. sel = { type, adults, children, transport } ──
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
        lines.push({ label: 'Trajet privé', value: f(u) });
        local += u; base += o.amount;
      }
    } else {
      const u = L(pr(d).person);
      lines.push({ label: `${adults} adultes × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transport', value: 'Inclus' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transport', value: 'Non inclus', muted: true });
        notes.push('Le transport n\'est pas inclus. Contactez-nous pour l\'organiser.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Prise en charge groupe : ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Transport privé', value: (t.private.from ? 'à partir de ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`Le transport privé commence à ${f(tu)}. Le tarif exact vous sera confirmé.`); }
        } else {
          lines.push({ label: 'Transport', value: 'Non requis', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'à partir de ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (environ ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'avec transport en groupe', private: 'avec transport privé', none: 'sans transport' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `en ${type === 'group' ? 'groupe' : 'privé'} pour ${whoText}`
      : `pour ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      // Texte brut pour l'e-mail de réservation
      details: lines.map((l) => `${l.label} : ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();