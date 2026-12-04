/* Optional dashboard-to-site bridge. Existing static content remains the fallback. */
(function () {
  'use strict';

  var data = window.destData || (window.destData = {});
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var scriptUrl = document.currentScript && document.currentScript.src;
  var feedUrl = new URL('public-catalog.php', scriptUrl || location.href);
  feedUrl.searchParams.set('lang', lang);
  window.FE_CATALOG_READY = fetch(feedUrl.toString(), {
    credentials: 'same-origin',
    headers: { Accept: 'application/json' }
  }).then(function (response) {
    if (!response.ok) throw new Error('Catalog unavailable');
    return response.json();
  }).then(function (payload) {
    var products = Array.isArray(payload.products) ? payload.products : [];
    var additions = [];

    products.forEach(function (product) {
      if (!product.key) return;
      var previous = data[product.key] || {};
      if (product.status === 'archived') {
        if (previous.title) data[product.key] = Object.assign({}, previous, { archived: true });
        return;
      }
      if (!product.title) return;
      data[product.key] = Object.assign({}, previous, {
        id: product.id,
        cmsManaged: true,
        archived: false,
        type: product.type,
        title: product.title,
        tag: product.tag || previous.tag || '',
        description: product.description || '',
        image: product.image || previous.image || '',
        gallery: product.gallery || [],
        duration: product.duration || '',
        distance: product.distance || '',
        pricing: product.pricing || previous.pricing || {},
        highlights: product.highlights || [],
        includes: product.includes || [],
        notIncluded: product.notIncluded || [],
        metaTitle: product.metaTitle || product.title,
        metaDescription: product.metaDescription || product.description || ''
      });
      if (!previous.title) additions.push({ key: product.key, type: product.type });
    });

    window.FE_CATALOG_ADDITIONS = additions;
    window.dispatchEvent(new CustomEvent('fe:catalog-ready', { detail: { additions: additions } }));
    return true;
  }).catch(function () {
    window.FE_CATALOG_ADDITIONS = [];
    return false;
  });
})();
