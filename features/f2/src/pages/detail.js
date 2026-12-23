// /strains/:slug detail page (f2).
// Build-time only: returns a complete HTML document for one strain entry.
// Subjective fields are hedged as reported impressions, missing citable values
// render [NEEDS SOURCE], and the page shell carries the persistent disclaimer.

import { renderPage, escapeHtml, needsSourceMarker, phenotypeNote } from '../components/ui.js';

function rangeBlock(label, range, missing) {
  const value =
    missing || !range
      ? needsSourceMarker(label.toLowerCase())
      : `${range.min}–${range.max}%`;
  return [
    '<div class="detail-field">',
    `<dt>${escapeHtml(label)} range</dt>`,
    `<dd>${value}</dd>`,
    '</div>',
  ].join('');
}

function tagBlock(title, hint, values, missing, field) {
  const items =
    missing || !Array.isArray(values) || values.length === 0
      ? `<li>${needsSourceMarker(field)}</li>`
      : values.map((value) => `<li class="tag">${escapeHtml(value)}</li>`).join('');
  return [
    `<section class="detail-section" data-field="${escapeHtml(field)}">`,
    `<h2>${escapeHtml(title)}</h2>`,
    `<p class="detail-section__hint">${escapeHtml(hint)}</p>`,
    `<ul class="tag-list">${items}</ul>`,
    '</section>',
  ].join('');
}

export function render(strain) {
  if (!strain || typeof strain !== 'object') {
    return renderPage({
      title: 'Strain not found',
      body: [
        '<h1>Strain not found</h1>',
        '<p class="empty-state">That strain entry is not in the library.</p>',
        '<p><a class="btn" href="/strains/">Back to the strain library</a></p>',
      ].join('\n'),
    });
  }

  const missing = strain.needsSource || {};
  const name = escapeHtml(strain.name || 'Unnamed entry');
  const slug = escapeHtml(strain.slug || '');
  const type = strain.type ? escapeHtml(strain.type) : needsSourceMarker('type');
  const summary = strain.summary
    ? `<p>${escapeHtml(strain.summary)}</p>`
    : `<p>${needsSourceMarker('summary')}</p>`;
  const source = strain.source
    ? escapeHtml(strain.source)
    : needsSourceMarker('source');

  const body = [
    `<p class="breadcrumb"><a href="/strains/">Strain library</a></p>`,
    `<h1>${name}</h1>`,
    `<p class="detail-type">Type: ${type}</p>`,
    summary,
    '<dl class="detail-ranges">',
    rangeBlock('THC', strain.thc_range, missing.thc),
    rangeBlock('CBD', strain.cbd_range, missing.cbd),
    '</dl>',
    tagBlock(
      'Effects',
      'Commonly reported impressions, not measurements; some users report these and others do not.',
      strain.effects,
      missing.effects,
      'effects'
    ),
    tagBlock(
      'Flavours',
      'Sensory descriptions reported by users, not measured chemistry.',
      strain.flavors,
      missing.flavors,
      'flavors'
    ),
    tagBlock(
      'Terpenes',
      'Terpene names are commonly reported associations for this cultivar, not a lab result.',
      strain.terpenes,
      missing.terpenes,
      'terpenes'
    ),
    tagBlock(
      'Also known as',
      'Alternative cultivar names seen in listings.',
      strain.aka,
      missing.aka,
      'aka'
    ),
    phenotypeNote(),
    `<p class="detail-source">Source: ${source}</p>`,
    '<div class="detail-actions">',
    `<a class="btn" href="/compare/?strains=${encodeURIComponent(strain.slug || '')}" data-slug="${slug}">Compare</a>`,
    '<a class="btn btn--reset" href="/strains/">Back to library</a>',
    '</div>',
  ].join('\n');

  return renderPage({ title: `${strain.name || 'Strain'} – Strain library`, body });
}
