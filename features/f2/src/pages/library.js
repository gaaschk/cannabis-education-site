// /strains browse page (f2): server-rendered list + inline in-memory filter script.
// Search/filter semantics mirror src/lib/library.js (AND across facets, OR within
// a facet, THC-min buckets, case-insensitive search over name/aka/effects/
// flavors/terpenes/summary). Cards are rendered once by the build; the script
// only shows/hides them, so no card markup is duplicated in the browser.

import { deriveFacets, applyFilters } from '../lib/library.js';
import { renderPage, strainCard, escapeHtml } from '../components/ui.js';
import { renderFilterPanel } from '../components/filter-panel.js';

function resultsHtml(list) {
  return list
    .map(
      (strain) =>
        `<div class="results__item" data-slug="${escapeHtml(strain.slug)}">${strainCard(strain)}</div>`
    )
    .join('\n');
}

export function render(strains, activeFilters = {}) {
  const all = Array.isArray(strains) ? strains : [];
  const active = activeFilters && typeof activeFilters === 'object' ? activeFilters : {};
  const facets = deriveFacets(all);
  const matches = applyFilters(all, active);
  const isEmpty = matches.length === 0;

  const body = [
    '<h1>Strain library</h1>',
    '<p class="lede">Browse commonly listed cultivars. Effects, flavours and terpene notes are commonly reported sensory impressions, not measurements; cannabinoid figures are typical ranges, not guarantees. Every entry notes that phenotypes vary.</p>',
    renderFilterPanel(facets, active),
    '<section class="results" aria-labelledby="results-heading">',
    '<h2 id="results-heading">Results</h2>',
    `<p class="results__count" id="results-count" aria-live="polite">Showing ${matches.length} of ${all.length} strains</p>`,
    `<p class="empty-state" id="results-empty" role="status"${isEmpty ? '' : ' hidden'}>No strains match your filters</p>`,
    `<div class="results__list" id="results-list">${resultsHtml(matches)}</div>`,
    '</section>',
  ].join('\n');

  const dataScript = `window.__STRAINS__ = ${JSON.stringify(all).replace(/</g, '\\u003c')};`;

  return renderPage({
    title: 'Strain library',
    body,
    scripts: [dataScript, CLIENT_SCRIPT],
  });
}

// Inline script: reads window.__STRAINS__, filters in memory, mirrors the
// active filters into the URL query (replaceState), and refocuses the search
// input after a facet change or reset. No globals other than window.__STRAINS__.
export const CLIENT_SCRIPT = `(function () {
  'use strict';
  var form = document.getElementById('filter-panel');
  var list = document.getElementById('results-list');
  var empty = document.getElementById('results-empty');
  var count = document.getElementById('results-count');
  var search = document.getElementById('strain-search');
  if (!form || !list) return;

  var strains = Array.isArray(window.__STRAINS__) ? window.__STRAINS__ : [];
  if (!strains.length) return;
  var bySlug = Object.create(null);
  strains.forEach(function (s) { bySlug[s.slug] = s; });
  var items = Array.prototype.slice.call(list.querySelectorAll('.results__item'));

  // Mirrors THC_BUCKETS in src/lib/library.js; keep in step.
  var BUCKETS = [
    { id: 'thc-min-under-15', min: 0, max: 15 },
    { id: 'thc-min-15-19', min: 15, max: 20 },
    { id: 'thc-min-20-plus', min: 20, max: 100 }
  ];

  function lower(values) {
    return (values || []).map(function (v) { return String(v).toLowerCase(); });
  }
  function haystack(s) {
    return [s.name].concat(s.aka || [], s.effects || [], s.flavors || [], s.terpenes || [], [s.summary])
      .filter(Boolean).join(' ').toLowerCase();
  }
  function checkedValues(name) {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="' + name + '"]:checked'))
      .map(function (input) { return input.value.toLowerCase(); })
      .filter(Boolean);
  }
  function readForm() {
    return {
      q: search ? search.value.trim() : '',
      type: checkedValues('type')[0] || '',
      effects: checkedValues('effects'),
      flavors: checkedValues('flavors'),
      cbd: checkedValues('cbd')[0] || ''
    };
  }
  function matches(s, f) {
    if (f.type && s.type !== f.type) return false;
    if (f.effects.length && !lower(s.effects).some(function (t) { return f.effects.indexOf(t) !== -1; })) return false;
    if (f.flavors.length && !lower(s.flavors).some(function (t) { return f.flavors.indexOf(t) !== -1; })) return false;
    if (f.cbd) {
      var bucket = null;
      for (var i = 0; i < BUCKETS.length; i++) if (BUCKETS[i].id === f.cbd) bucket = BUCKETS[i];
      if (!bucket || !s.thc_range) return false;
      if (!(s.thc_range.min >= bucket.min && s.thc_range.min < bucket.max)) return false;
    }
    if (f.q && haystack(s).indexOf(f.q.toLowerCase()) === -1) return false;
    return true;
  }
  function toQuery(f) {
    var p = new URLSearchParams();
    if (f.q) p.set('q', f.q);
    if (f.type) p.set('type', f.type);
    f.effects.slice().sort().forEach(function (v) { p.append('effects', v); });
    f.flavors.slice().sort().forEach(function (v) { p.append('flavors', v); });
    if (f.cbd) p.set('cbd', f.cbd);
    var q = p.toString();
    return q ? '?' + q : '';
  }
  function update() {
    var f = readForm();
    var shown = 0;
    items.forEach(function (item) {
      var s = bySlug[item.getAttribute('data-slug')];
      var visible = !!s && matches(s, f);
      item.hidden = !visible;
      item.style.display = visible ? '' : 'none';
      if (visible) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = 'Showing ' + shown + ' of ' + items.length + ' strains';
    try {
      if (window.history && history.replaceState) {
        history.replaceState(null, '', location.pathname + toQuery(f));
      }
    } catch (err) { /* non-http preview: keep filtering, skip URL sync */ }
  }
  function fromQuery() {
    var p = new URLSearchParams(location.search);
    if (search) search.value = p.get('q') || '';
    function radio(name, value) {
      Array.prototype.forEach.call(form.querySelectorAll('input[name="' + name + '"]'), function (input) {
        input.checked = input.value.toLowerCase() === value;
      });
    }
    function checks(name, values) {
      Array.prototype.forEach.call(form.querySelectorAll('input[name="' + name + '"]'), function (input) {
        input.checked = values.indexOf(input.value.toLowerCase()) !== -1;
      });
    }
    radio('type', (p.get('type') || '').toLowerCase());
    radio('cbd', (p.get('cbd') || '').toLowerCase());
    checks('effects', p.getAll('effects').map(function (v) { return v.toLowerCase(); }));
    checks('flavors', p.getAll('flavors').map(function (v) { return v.toLowerCase(); }));
  }

  form.addEventListener('input', update);
  form.addEventListener('change', function (event) {
    update();
    if (event.target && event.target.name !== 'q' && search) search.focus();
  });
  form.addEventListener('submit', function (event) { event.preventDefault(); update(); });
  form.addEventListener('reset', function () {
    window.setTimeout(function () { update(); if (search) search.focus(); }, 0);
  });

  if (location.search) {
    fromQuery();
    update();
  }
})();`;
