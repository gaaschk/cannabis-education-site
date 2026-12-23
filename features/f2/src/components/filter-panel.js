// Faceted filter panel for the strain library (f2).
// Returns an HTML fragment only: no DOM access and no event handling.
// The browse page's inline script listens for input/change/reset events.

import { escapeHtml } from './ui.js';

function asList(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeActive(activeFilters) {
  const active = activeFilters && typeof activeFilters === 'object' ? activeFilters : {};
  const lowerList = (value) => asList(value).map((item) => String(item).toLowerCase());
  return {
    q: String(active.q ?? ''),
    type: String(active.type ?? '').toLowerCase(),
    effects: lowerList(active.effects),
    flavors: lowerList(active.flavors),
    cbd: String(active.cbd ?? ''),
  };
}

function capitalize(value) {
  const text = String(value ?? '');
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function option({ id, type, name, value, label, checked = false, count }) {
  const countHtml =
    typeof count === 'number'
      ? ` <span class="facet-option__count">${count} ${count === 1 ? 'entry' : 'entries'}</span>`
      : '';
  return [
    `<label class="facet-option" for="${escapeHtml(id)}">`,
    `<input class="facet-control" id="${escapeHtml(id)}" type="${type}" name="${escapeHtml(name)}" value="${escapeHtml(value)}"${checked ? ' checked' : ''}>`,
    `<span class="facet-option__label">${escapeHtml(label)}${countHtml}</span>`,
    '</label>',
  ].join('');
}

function facetGroup(legend, optionsHtml, hint) {
  return [
    '<fieldset class="facet-group">',
    `<legend>${escapeHtml(legend)}</legend>`,
    hint ? `<p class="facet-hint">${escapeHtml(hint)}</p>` : '',
    '<div class="facet-options">',
    optionsHtml || '<p class="facet-empty">No options available.</p>',
    '</div>',
    '</fieldset>',
  ]
    .filter(Boolean)
    .join('\n');
}

export function renderFilterPanel(facets, activeFilters) {
  const data = facets && typeof facets === 'object' ? facets : {};
  const active = normalizeActive(activeFilters);
  const types = asList(data.types).filter((type) => String(type).trim() !== '');
  const effects = asList(data.effects).filter((facet) => facet && facet.tag);
  const flavors = asList(data.flavors).filter((facet) => facet && facet.tag);
  const cannabinoid = asList(data.cannabinoid).filter((bucket) => bucket && bucket.id);

  const typeOptions = [
    option({
      id: 'filter-type-any',
      type: 'radio',
      name: 'type',
      value: '',
      label: 'Any type',
      checked: active.type === '',
    }),
    ...types.map((type, index) => {
      const value = String(type).toLowerCase();
      return option({
        id: `filter-type-${index}`,
        type: 'radio',
        name: 'type',
        value,
        label: capitalize(type),
        checked: active.type === value,
      });
    }),
  ].join('\n');

  const effectOptions = effects
    .map((facet, index) => {
      const tag = String(facet.tag).toLowerCase();
      return option({
        id: `filter-effects-${index}`,
        type: 'checkbox',
        name: 'effects',
        value: tag,
        label: String(facet.label ?? facet.tag),
        checked: active.effects.includes(tag),
        count: facet.count,
      });
    })
    .join('\n');

  const flavorOptions = flavors
    .map((facet, index) => {
      const tag = String(facet.tag).toLowerCase();
      return option({
        id: `filter-flavors-${index}`,
        type: 'checkbox',
        name: 'flavors',
        value: tag,
        label: String(facet.label ?? facet.tag),
        checked: active.flavors.includes(tag),
        count: facet.count,
      });
    })
    .join('\n');

  const cannabinoidOptions = [
    option({
      id: 'filter-cbd-any',
      type: 'radio',
      name: 'cbd',
      value: '',
      label: 'Any THC range',
      checked: active.cbd === '',
    }),
    ...cannabinoid.map((bucket, index) => {
      const value = String(bucket.id);
      return option({
        id: `filter-cbd-${index}`,
        type: 'radio',
        name: 'cbd',
        value,
        label: String(bucket.label ?? value),
        checked: active.cbd === value,
      });
    }),
  ].join('\n');

  const searchField = [
    '<div class="search-field">',
    '<label class="search-field__label" for="strain-search">Search strains</label>',
    `<input class="search-input" id="strain-search" type="search" name="q" value="${escapeHtml(active.q)}" aria-describedby="strain-search-hint" autocomplete="off">`,
    '<p class="search-hint" id="strain-search-hint">Matches name, also-known-as, effects, flavours, terpenes and summary.</p>',
    '</div>',
  ].join('\n');

  return [
    '<form class="filter-panel" id="filter-panel" role="search" action="/strains/" method="get" aria-label="Search and filter strains">',
    searchField,
    facetGroup('Type', typeOptions),
    facetGroup('Effects', effectOptions, 'Reported impressions, not measurements. Labels are hedged as commonly reported or some users report.'),
    facetGroup('Flavours', flavorOptions, 'Sensory reports, not measurements.'),
    facetGroup(
      'THC range (minimum)',
      cannabinoidOptions,
      'Buckets describe the low end of a listed THC range; individual plants and batches vary.'
    ),
    '<div class="filter-actions">',
    '<button class="btn btn--reset" type="reset">Reset filters</button>',
    '</div>',
    '</form>',
  ].join('\n');
}
