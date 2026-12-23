// Shared HTML fragments for the strain library (f2).
// Build-time only: every export returns an HTML string for static rendering.
// Nothing here touches the DOM; the browser-side filter script lives in
// src/pages/library.js and does not import this module.

import { NEEDS_SOURCE, PHENOTYPE_NOTE } from '../lib/library.js';

let markerCounter = 0;

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugifyId(value) {
  const id = String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return id || 'field';
}

// Persistent banner. The sentence below is required verbatim on every page.
export function disclaimerBanner() {
  return [
    '<aside class="disclaimer" role="note" aria-label="Educational disclaimer">',
    'This content is educational only and is not medical advice.',
    '</aside>',
  ].join('');
}

// Renders [NEEDS SOURCE] and points assistive tech at the wording
// "additional information, source needed". Ids are unique per marker.
export function needsSourceMarker(field = 'field') {
  markerCounter += 1;
  const id = `needs-source-desc-${slugifyId(field)}-${markerCounter}`;
  return (
    `<span class="needs-source" data-field="${escapeHtml(field)}" aria-describedby="${id}">` +
    NEEDS_SOURCE +
    `<span id="${id}" class="visually-hidden">additional information, source needed</span>` +
    '</span>'
  );
}

export function phenotypeNote() {
  return `<p class="phenotype-note">${escapeHtml(PHENOTYPE_NOTE)}</p>`;
}

function rangeLine(label, range, missing) {
  const value =
    missing || !range
      ? needsSourceMarker(label.toLowerCase())
      : `${range.min}–${range.max}%`;
  return `<span class="range"><span class="range__label">${escapeHtml(label)} range</span> ${value}</span>`;
}

function tagList(label, values, missing, field) {
  const items =
    missing || !Array.isArray(values) || values.length === 0
      ? needsSourceMarker(field)
      : values.map((value) => `<span class="tag">${escapeHtml(value)}</span>`).join(' ');
  return (
    '<div class="tag-group">' +
    `<span class="tag-group__label">${escapeHtml(label)}</span> ` +
    `<span class="tag-group__values">${items}</span>` +
    '</div>'
  );
}

// One strain summary in the browse list. Ranges are always min–max, never a
// single figure, and subjective fields are labelled as reports.
export function strainCard(strain) {
  const data = strain || {};
  const missing = data.needsSource || {};
  const slug = escapeHtml(data.slug || '');
  const name = escapeHtml(data.name || 'Unnamed entry');
  const type = data.type ? escapeHtml(data.type) : needsSourceMarker('type');
  const summary = data.summary
    ? `<p class="strain-card__summary">${escapeHtml(data.summary)}</p>`
    : `<p class="strain-card__summary">${needsSourceMarker('summary')}</p>`;

  return [
    `<article class="strain-card" data-slug="${slug}" data-type="${escapeHtml(data.type || '')}">`,
    `<h2 class="strain-card__name"><a href="/strains/${slug}/">${name}</a></h2>`,
    `<p class="strain-card__type">Type: ${type}</p>`,
    `<p class="strain-card__ranges">${rangeLine('THC', data.thc_range, missing.thc)} ${rangeLine('CBD', data.cbd_range, missing.cbd)}</p>`,
    '<p class="strain-card__hint">Effects and flavours are commonly reported sensory impressions, not measurements.</p>',
    tagList('Effects', data.effects, missing.effects, 'effects'),
    tagList('Flavours', data.flavors, missing.flavors, 'flavors'),
    summary,
    phenotypeNote(),
    `<a class="btn" href="/strains/${slug}/">View strain</a>`,
    '</article>',
  ].join('');
}

// Full document shell. `scripts` is an array of inline script bodies; the
// library page passes its filter script here.
export function renderPage({ title, body, scripts = [] } = {}) {
  const scriptTags = (Array.isArray(scripts) ? scripts : [scripts])
    .filter(Boolean)
    .map((script) => `<script>${script}</script>`)
    .join('\n');

  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title || 'Strain library')}</title>`,
    '<link rel="stylesheet" href="/styles.css">',
    '</head>',
    '<body class="page">',
    '<a class="skip-link" href="#main">Skip to content</a>',
    disclaimerBanner(),
    '<main id="main" class="page__main">',
    body || '',
    '</main>',
    scriptTags,
    '</body>',
    '</html>',
  ]
    .filter(Boolean)
    .join('\n');
}
