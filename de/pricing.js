// Preisberechnung für Funny Ausflüge (Deutsche Version).
// Karten, Produktseite, Buchungsformular und Kontakt greifen auf diese Datei zu.
//
//   Ausflüge & Wüstentouren: Privat = Preis für 2 Personen (jede weitere Person +35 %). Gruppe = ein Preis pro Person (ab 1 Person).
//   Aktivitäten: ein Preis pro Person + Transportoption (kostenlos, Gruppentransfer, Privattransfer oder auf Anfrage).
//
// Benötigt zuvor geladenes currency.js.
(function () {
  'use strict';

  const FE = window.FE_CURRENCY || {
    isBase: true, toLocal: (n) => Math.round(n), format: (n) => Math.round(n) + ' €', baseText: (n) => Math.round(n) + ' € EUR',
  };
  const MIN_ADULTS = 2; // Mindestens 2 Erwachsene für Privattouren

  const pr = (d) => d.pricing || {};
  const kind = (d) => (pr(d).person != null ? 'activity' : 'trip');
  const hasGroup = (d) => kind(d) === 'trip' && !!pr(d).group;
  const safeType = (d, t) => (t === 'group' && hasGroup(d) ? 'group' : 'private');
  const minAdultsFor = (d, type) => {
    const k = kind(d);
    if (k === 'activity') return 1;
    return safeType(d, type) === 'group' ? 1 : MIN_ADULTS;
  };
  const perText = (per) => (per === 'person' ? 'pro Person' : 'pro Fahrt');
  const L = (base) => FE.toLocal(base);
  const f = (n) => FE.format(n);
  const transport = (d) => pr(d).transport || { type: 'none' };
  const CHILD_NOTE = "Der angegebene Gesamtpreis gilt für Erwachsene. Kinderpreise bestätigen wir individuell mit Ihnen.";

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
      { key: 'group', label: 'Gruppentransfer', desc: 'Gemeinsam mit anderen Reisenden', base: t.group.amount, per: 'person', from: !!t.group.from },
      { key: 'private', label: 'Privater Transfer', desc: 'Ihr eigenes Fahrzeug', base: t.private.amount, per: 'trip', from: !!t.private.from },
      { key: 'none', label: 'Ohne Transfer', desc: 'Eigene Anreise zum Treffpunkt', base: 0, per: 'trip', from: false },
    ];
  }
  const defaultTransport = (d) => (transport(d).type === 'options' ? 'group' : '');
  const safeTransport = (d, key) => (transportChoices(d).some((c) => c.key === key) ? key : defaultTransport(d));
  function transportHint(d) {
    const t = transport(d);
    if (t.type === 'free') return 'Transport inklusive';
    if (t.type === 'contact') return 'Transport auf Anfrage';
    if (t.type === 'options') return `Gruppentransfer ab ${f(L(t.group.amount))} pro Person`;
    return '';
  }

  const who = (a, c) => `${a} ${a === 1 ? 'Erwachsener' : 'Erwachsene'}` + (c > 0 ? ` und ${c} ${c === 1 ? 'Kind' : 'Kinder'}` : '');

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
        const adultWord = adults === 1 ? 'Erwachsener' : 'Erwachsene';
        lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(u * adults) });
        local += u * adults; base += o.amount * adults;
        if (kids > 0) notes.push(CHILD_NOTE);
      } else {
        // Privatfahrten: Der Grundpreis gilt für 2 Personen, jede weitere Person erhöht ihn um 35 % (wie in der englischen Version)
        let adjustedU = u;
        let adjustedBase = o.amount;

        if (o.per === 'scaled') {
          adjustedU = Math.round(u * (adults / MIN_ADULTS));
          adjustedBase = Math.round(o.amount * (adults / MIN_ADULTS));
        } else {
          const extraAdults = Math.max(0, adults - MIN_ADULTS);
          adjustedU = Math.round((u * MIN_ADULTS) + (u * 0.35 * extraAdults));
          adjustedBase = Math.round((o.amount * MIN_ADULTS) + (o.amount * 0.35 * extraAdults));
        }

        lines.push({ label: `Private Fahrt (${who(adults, kids)})`, value: f(adjustedU) });
        local += adjustedU; base += adjustedBase;
        if (kids > 0) notes.push(CHILD_NOTE);
      }
    } else {
      const u = L(pr(d).person);
      const adultWord = adults === 1 ? 'Erwachsener' : 'Erwachsene';
      lines.push({ label: `${adults} ${adultWord} × ${f(u)}`, value: f(u * adults) });
      local += u * adults; base += pr(d).person * adults;
      if (kids > 0) notes.push(CHILD_NOTE);
      const t = transport(d);
      if (t.type === 'free') {
        lines.push({ label: 'Transport', value: 'Inklusive' });
      } else if (t.type === 'contact') {
        lines.push({ label: 'Transport', value: 'Nicht inbegriffen', muted: true });
        notes.push('Der Transport ist nicht inbegriffen. Kontaktieren Sie uns, um ihn zu organisieren.');
      } else if (t.type === 'options') {
        transportKey = safeTransport(d, sel.transport);
        if (transportKey === 'group') {
          const tu = L(t.group.amount);
          lines.push({ label: `Gruppentransfer : ${adults} × ${f(tu)}`, value: f(tu * adults) });
          local += tu * adults; base += t.group.amount * adults;
        } else if (transportKey === 'private') {
          const tu = L(t.private.amount);
          lines.push({ label: 'Privater Transfer', value: (t.private.from ? 'ab ' : '') + f(tu) });
          local += tu; base += t.private.amount;
          if (t.private.from) { approx = true; notes.push(`Der Privattransfer beginnt ab ${f(tu)}. Der genaue Preis wird Ihnen bestätigt.`); }
        } else {
          lines.push({ label: 'Transport', value: 'Nicht erforderlich (eigene Anreise)', muted: true });
        }
      }
    }

    const totalText = f(local);
    const totalLabel = approx ? 'ab ' + totalText : totalText;
    const totalFull = FE.isBase ? totalLabel : `${totalLabel} (ca. ${FE.baseText(base)})`;
    const whoText = who(adults, kids);
    const tWords = { group: 'mit Gruppentransfer', private: 'mit privatem Transfer', none: 'ohne Transport' }[transportKey] || '';
    const requestText = k === 'trip'
      ? `als ${type === 'group' ? 'Gruppe' : 'Privattour'} für ${whoText}`
      : `für ${whoText}${tWords ? ' ' + tWords : ''}`;
    return {
      kind: k, type, adults, children: kids, transport: transportKey,
      lines, notes, approx, totalLocal: local, totalText, totalLabel, totalBase: base, totalFull,
      whoText, requestText,
      details: lines.map((l) => `${l.label} : ${l.value}`).concat(notes).join('\n'),
    };
  }

  window.FE_PRICING = {
    MIN_ADULTS, kind, hasGroup, safeType, minAdultsFor, perText, headline, headlineText, sortKey,
    transportChoices, defaultTransport, safeTransport, transportHint, quote, who,
  };
})();