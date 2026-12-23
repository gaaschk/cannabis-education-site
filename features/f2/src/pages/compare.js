// /compare page (f2): up to three strains side by side.
// Build-time only: returns a complete HTML document via ui.renderPage, so the
// persistent educational-not-medical-advice banner is included automatically.
// Missing values render [NEEDS SOURCE]; subjective fields stay hedged.

import { parseCompareSlugs, MAX_COMPARE } from '../lib/library.js';
import { renderPage, escapeHtml, needsSourceMarker, phenotypeNote } from '../components/ui.js';

const CLAMP_MESSAGE = 'Compare limited to 3 strains';

function rangeValue(strain, key, range) {
  const missing = strain.needsSource && strain.needsSource[key];
  if (missing || !range) return needsSourceMarker(key);
  return `${escapeHtml(range.min)}–${escapeHtml(range.max)}%`;
}

function listValue(strain, key, values) {
  const missing = strain.needsSource && strain.needsSource[key];
  if (missing || !Array.isArray(values) || values.length === 0) {
    return needsSourceMarker(key);
  }
  const items = values.map((value) => `<li class="tag">${escapeHtml(value)}</li>`).join('');
  return `<ul class="tag-list">${items}</ul>`;
}

// Row definitions: each value() receives one strain (never null here) and
// returns trusted HTML built only from escaped data or needsSourceMarker().
const ROWS = [
  { label: 'Type', value: (s) => (s.type ? escapeHtml(s.type) : needsSourceMarker('type')) },
  { label: 'THC range', value: (s) => rangeValue(s, 'thc', s.thc_range) },
  { label: 'CBD range', value: (s) => rangeValue(s, 'cbd', s.cbd_range) },
  { label: 'Effects', value: (s) => listValue(s, 'effects', s.effects) },
  { label: 'Flavours', value: (s) => listValue(s, 'flavors', s.flavors) },
  { label: 'Terpenes', value: (s) => listValue(s, 'terpenes', s.terpenes) },
  { label: 'Also known as', value: (s) => listValue(s, 'aka', s.aka) },
  { label: 'Summary', value: (s) => (s.summary ? escapeHtml(s.summary) : needsSourceMarker('summary')) },
  { label: 'Source', value: (s) => (s.source ? escapeHtml(s.source) : needsSourceMarker('source')) },
];

function resolveSelected(strains, slugs) {
  const index = new Map();
  strains.forEach((strain) => {
    if (strain && strain.slug) index.set(String(strain.slug).toLowerCase(), strain);
  });
  const seen = new Set();
  const selected = [];
  (Array.isArray(slugs) ? slugs : []).forEach((slug) => {
    const key = String(slug || '').trim().toLowerCase();
    if (!key || seen.has(key) || !index.has(key)) return;
    seen.add(key);
    selected.push(index.get(key));
  });
  return selected;
}

function compareTable(selected) {
  const columns = selected
    .map((s) => {
      const slug = escapeHtml(s.slug || '');
      return `<th scope="col"><a href="/strains/${slug}/">${escapeHtml(s.name || 'Unnamed entry')}</a></th>`;
    })
    .join('');
  const rows = ROWS.map((row) => {
    const cells = selected.map((s) => `<td>${row.value(s)}</td>`).join('');
    return `<tr><th scope="row">${escapeHtml(row.label)}</th>${cells}</tr>`;
  }).join('\n');
  const caption =
    `Side-by-side comparison of ${selected.length} strain${selected.length === 1 ? '' : 's'}. ` +
    'Effects, flavours and terpene notes are commonly reported impressions, not measurements; THC and CBD are typical ranges, not guarantees.';
  return [
    '<div class="compare-scroll">',
    '<table class="compare-table">',
    `<caption>${escapeHtml(caption)}</caption>`,
    `<thead><tr><th scope="col">Field</th>${columns}</tr></thead>`,
    `<tbody>${rows}</tbody>`,
    '</table>',
    '</div>',
  ].join('\n');
}

export function render(strains, slugsParam) {
  const library = Array.isArray(strains) ? strains : [];
  const parsed = parseCompareSlugs(slugsParam) || { slugs: [], clamped: false };
  const selected = resolveSelected(library, parsed.slugs);
  const notices = [];

  if (parsed.clamped) {
    notices.push(`<p class="notice notice--warning" role="status">${CLAMP_MESSAGE}. The first three were kept.</p>`);
  }

  if (selected.length === 0) {
    const body = [
      '<p class="breadcrumb"><a href="/strains/">Strain library</a></p>',
      '<h1>Compare strains</h1>',
      ...notices,
      '<p class="empty-state" role="status">No strains selected to compare. Choose up to three from the <a href="/strains/">strain library</a>.</p>',
      phenotypeNote(),
    ].join('\n');
    return renderPage({ title: 'Compare strains', body });
  }

  const remaining = Math.max(0, MAX_COMPARE - selected.length);
  const addMore = remaining
    ? `<p class="compare-prompt">Showing ${selected.length} of ${MAX_COMPARE} possible strains. ` +
      `Add ${remaining} more from the <a href="/strains/">strain library</a> to compare side by side.</p>`
    : '';

  const body = [
    '<p class="breadcrumb"><a href="/strains/">Strain library</a></p>',
    '<h1>Compare strains</h1>',
    ...notices,
    compareTable(selected),
    addMore,
    phenotypeNote(),
    '<div class="detail-actions">',
    '<a class="btn btn--reset" href="/strains/">Back to library</a>',
    '</div>',
  ]
    .filter(Boolean)
    .join('\n');

  return renderPage({ title: 'Compare strains', body });
}
