/* Localized, read-only bridge for CMS managed blog content. */
(function () {
  'use strict';
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var scriptUrl = document.currentScript && document.currentScript.src;
  var feedUrl = new URL('public-catalog.php', scriptUrl || location.href);
  feedUrl.searchParams.set('lang', lang);
  var projectBase = new URL('../', scriptUrl || location.href).href;
  var prefix = projectBase + (lang === 'en' ? '' : lang + '/');
  var esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pageSlug = function () { return decodeURIComponent(location.pathname.split('/').pop() || '').replace(/\.html?$/i, ''); };
  var bodyMarkup = function (description) {
    var content = String(description || '').trim();
    if (/<(?:h[2-4]|p|strong|b|em|i|u|a|blockquote|ul|ol|li|br|hr)\b/i.test(content)) return content;
    return content.split(/\n{2,}/).map(function (part) {
      var text = part.trim();
      return text ? '<p class="mt-5 text-base leading-8 text-slate2">' + esc(text) + '</p>' : '';
    }).join('');
  };
  var exploreAside = function () {
    var copy = {
      en: ['Explore Morocco', 'Keep planning your trip', 'Find an excursion that fits your dates, interests and pace.', ['Excursions from Marrakech →', 'Desert tours →', 'Outdoor activities →', 'Airport transfers →', 'Contact and booking →']],
      fr: ['Explorer le Maroc', 'Continuer à préparer le voyage', 'Trouvez une excursion adaptée à vos dates, à vos envies et à votre rythme.', ['Excursions depuis Marrakech →', 'Circuits dans le désert →', 'Activités en plein air →', 'Transferts aéroport →', 'Contact et réservation →']],
      es: ['Explora Marruecos', 'Sigue preparando el viaje', 'Encuentra una excursión que se adapte a tus fechas, intereses y ritmo.', ['Excursiones desde Marrakech →', 'Tours por el desierto →', 'Actividades al aire libre →', 'Traslados al aeropuerto →', 'Contacto y reservas →']],
      de: ['Marokko entdecken', 'Plane deine Reise weiter', 'Finde einen Ausflug, der zu deinen Terminen, Interessen und deinem Tempo passt.', ['Ausflüge ab Marrakesch →', 'Wüstentouren →', 'Aktivitäten im Freien →', 'Flughafentransfers →', 'Kontakt und Buchung →']]
    }[lang] || ['Explore Morocco', 'Keep planning your trip', 'Find an excursion that fits your dates, interests and pace.', ['Excursions from Marrakech →', 'Desert tours →', 'Outdoor activities →', 'Airport transfers →', 'Contact and booking →']];
    var pages = ['excursions.html', 'desert-tours.html', 'activities.html', 'transfers.html', 'contact.html'];
    var links = copy[3].map(function (label, index) {
      return '<li><a class="hover:text-brand" href="' + prefix + pages[index] + '">' + esc(label) + '</a></li>';
    }).join('');
    return '<aside class="lg:col-span-4"><div class="rounded-3xl bg-mist p-6 sm:p-7 lg:sticky lg:top-24"><p class="text-sm font-bold uppercase tracking-widest text-brand">' + esc(copy[0]) + '</p><h2 class="mt-3 font-display text-2xl font-bold text-ink">' + esc(copy[1]) + '</h2><p class="mt-3 leading-7 text-slate2">' + esc(copy[2]) + '</p><ul class="mt-5 space-y-3 text-sm font-semibold">' + links + '</ul></div></aside>';
  };
  var refreshPagination = function () {
    var grid = document.getElementById('blog-grid');
    var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll(':scope > article')) : [];
    if (!cards.length) return;
    var perPage = 9;
    var totalPages = Math.max(1, Math.ceil(cards.length / perPage));
    var page = Math.max(1, Math.min(totalPages, Number.parseInt(new URLSearchParams(location.search).get('page') || '1', 10) || 1));
    cards.forEach(function (card, index) {
      card.hidden = card.dataset.archived === 'true' || index < (page - 1) * perPage || index >= page * perPage;
    });

    var count = document.getElementById('blog-count');
    var start = (page - 1) * perPage + 1;
    var end = Math.min(page * perPage, cards.length);
    if (count) {
      count.textContent = lang === 'fr' ? 'Guides ' + start + '–' + end + ' sur ' + cards.length
        : lang === 'es' ? 'Guías ' + start + '–' + end + ' de ' + cards.length
        : lang === 'de' ? 'Artikel ' + start + '–' + end + ' von ' + cards.length
        : 'Guides ' + start + '–' + end + ' of ' + cards.length;
    }

    var nav = document.getElementById('blog-pagination');
    if (!nav) return;
    var pageLink = function (label, target, current, disabled) {
      var url = prefix + 'blog.html?page=' + target;
      var classes = current
        ? 'rounded-full bg-brand px-5 py-3 font-semibold text-white'
        : 'rounded-full px-5 py-3 font-semibold text-ink ring-2 ring-ink/15 hover:bg-mist';
      if (disabled) classes += ' opacity-40 pointer-events-none';
      return '<a class="' + classes + '" href="' + url + '" data-page="' + target + '"' + (current ? ' aria-current="page"' : '') + (disabled ? ' aria-disabled="true"' : '') + '>' + label + '</a>';
    };
    var previous = lang === 'fr' ? '← Précédent' : lang === 'es' ? '← Anterior' : lang === 'de' ? '← Zurück' : '← Previous';
    var next = lang === 'fr' ? 'Suivant →' : lang === 'es' ? 'Siguiente →' : lang === 'de' ? 'Weiter →' : 'Next →';
    var links = [pageLink(previous, Math.max(1, page - 1), false, page === 1)];
    for (var number = 1; number <= totalPages; number++) links.push(pageLink(String(number), number, number === page, false));
    links.push(pageLink(next, Math.min(totalPages, page + 1), false, page === totalPages));
    nav.innerHTML = links.join('');
  };

  fetch(feedUrl.toString(), { credentials: 'same-origin', headers: { Accept: 'application/json' } })
    .then(function (response) { if (!response.ok) throw new Error('Catalog unavailable'); return response.json(); })
    .then(function (payload) {
      var posts = (payload.products || []).filter(function (post) { return post.type === 'blog'; });
      var grid = document.getElementById('blog-grid');
      var articleSlug = pageSlug();
      var selectedId = new URLSearchParams(location.search).get('article');
      var current = posts.find(function (post) { return selectedId ? post.id === selectedId : post.slug === articleSlug; });

      if (selectedId && current && current.status !== 'archived') {
        var main = document.querySelector('main');
        if (main) {
          document.title = current.metaTitle || current.title;
          main.innerHTML = '<section class="bg-mist"><div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><a class="text-sm font-semibold text-brand underline" href="' + prefix + 'blog.html">← ' + esc(lang === 'fr' ? 'Tous les articles' : lang === 'es' ? 'Todos los artículos' : lang === 'de' ? 'Alle Artikel' : 'All articles') + '</a><h1 class="mt-7 max-w-4xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">' + esc(current.title) + '</h1><p class="mt-5 max-w-3xl text-lg leading-relaxed text-slate2">' + esc(current.tag || '') + '</p></div></section><section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"><div class="grid gap-10 lg:grid-cols-12 lg:gap-14"><article class="blog-rich-content min-w-0 lg:col-span-8">' + (current.image ? '<img class="mb-8 max-h-[520px] w-full rounded-3xl object-cover" src="' + esc(current.image) + '" alt="">' : '') + bodyMarkup(current.description) + '</article>' + exploreAside() + '</div></section>';
        }
        return;
      }

      if (grid) {
        posts.forEach(function (post) {
          var card = Array.prototype.find.call(grid.querySelectorAll('article'), function (candidate) {
            return Array.prototype.some.call(candidate.querySelectorAll('a[href]'), function (anchor) {
              return anchor.getAttribute('href').split('/').pop().replace(/\.html?$/i, '') === post.slug;
            });
          });
          if (post.status === 'archived') { if (card) card.dataset.archived = 'true'; return; }
          if (card) {
            var heading = card.querySelector('h2 a');
            var summary = card.querySelector('p.text-sm.leading-relaxed');
            if (heading) heading.textContent = post.title;
            if (summary) summary.textContent = post.tag || '';
            return;
          }
          if (!post.isLegacy) {
            var href = prefix + 'blog.html?article=' + encodeURIComponent(post.id);
            var cardMarkup = document.createElement('article');
            cardMarkup.className = 'group overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-lg';
            cardMarkup.innerHTML = (post.image ? '<a class="block overflow-hidden" href="' + href + '"><img alt="" class="h-56 w-full object-cover" loading="lazy" src="' + esc(post.image) + '"></a>' : '') + '<div class="p-6"><h2 class="mt-3 font-display text-xl font-bold leading-snug text-ink"><a class="hover:text-brand" href="' + href + '">' + esc(post.title) + '</a></h2><p class="mt-3 text-sm leading-relaxed text-slate2">' + esc(post.tag || '') + '</p><a class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand" href="' + href + '">' + esc(lang === 'fr' ? 'Lire l’article' : lang === 'es' ? 'Leer artículo' : lang === 'de' ? 'Artikel lesen' : 'Read article') + ' →</a></div>';
            grid.appendChild(cardMarkup);
          }
        });
        refreshPagination();
      }

      if (current && current.status === 'archived') {
        var contentRoot = document.querySelector('main article .lg\\:col-span-8');
        if (contentRoot) contentRoot.textContent = lang === 'fr' ? 'Cet article n’est plus disponible.' : lang === 'es' ? 'Este artículo ya no está disponible.' : lang === 'de' ? 'Dieser Artikel ist nicht mehr verfügbar.' : 'This article is no longer available.';
      } else if (current && !selectedId) {
        document.title = current.metaTitle || current.title;
        var headingNode = document.querySelector('main h1');
        if (headingNode) headingNode.textContent = current.title;
        var descriptionNode = document.querySelector('main article .lg\\:col-span-8');
        if (descriptionNode) {
          var image = descriptionNode.querySelector('img');
          descriptionNode.innerHTML = (image ? image.outerHTML : '') + bodyMarkup(current.description);
        }
      }
    }).catch(function () { /* Static localized pages remain available if the feed is offline. */ });
})();
