// Library data layer for the strain browse feature (f2).
// Build-time only (Node, ESM). No DOM access, no network I/O, no event handling.
//
// The browser-side filtering in src/pages/library.js's CLIENT_SCRIPT mirrors the
// rules here (search fields, AND across facets / OR within a facet, THC-min
// buckets) because the site is static and the client script is inlined. Keep
// the two in step when changing filter semantics.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const NEEDS_SOURCE = '[NEEDS SOURCE]';

export const PHENOTYPE_NOTE =
  'Cultivar names describe a lineage and a commonly reported impression, not a guaranteed chemistry: phenotypes vary from plant to plant and batch to batch.';

export const MAX_COMPARE = 3;

const TYPE_ORDER = ['indica', 'sativa', 'hybrid'];

// THC-minimum buckets. Every label is a range; no single figure is ever shown as
// universal. A bucket matches when a strain's thc_range.min falls in [min, max).
// filters.cbd holds one of these ids (the cannabinoid facet).
export const THC_BUCKETS = [
  { id: 'thc-min-under-15', label: 'THC minimum under 15%', min: 0, max: 15 },
  { id: 'thc-min-15-19', label: 'THC minimum 15% to under 20%', min: 15, max: 20 },
  { id: 'thc-min-20-plus', label: 'THC minimum 20% or higher', min: 20, max: 100 },
];

// Hedging thresholds for facet labels: a tag carried by at least a quarter of
// entries is labelled "commonly reported"; the rest "some users report".
const HEDGE_THRESHOLD = 0.25;

function hasValue(value) {
  if (Array.isArray(value)) return value.length > 0;
  return value !== null && value !== undefined && String(value).trim() !== '';
}

function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter((item) => item !== '');
  }
  if (typeof value === 'string' && value.trim() !== '') return [value.trim()];
  return [];
}

function normalizeRange(value) {
  if (!value || typeof value !== 'object') return null;
  const { min, max } = value;
  if (typeof min !== 'number' || typeof max !== 'number') return null;
  if (Number.isNaN(min) || Number.isNaN(max) || min > max) return null;
  return { min, max };
}

function normalizeStrain(raw, file) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(`${file}: each entry must be a JSON object`);
  }
  const name = String(raw.name ?? '').trim();
  const slug = String(raw.slug ?? '').trim();
  if (!name || !slug) throw new Error(`${file}: entry is missing "name" or "slug"`);

  const thc_range = normalizeRange(raw.thc_range);
  const cbd_range = normalizeRange(raw.cbd_range);
  const source = hasValue(raw.source) ? String(raw.source).trim() : null;
  const aka = normalizeList(raw.aka);
  const effects = normalizeList(raw.effects);
  const flavors = normalizeList(raw.flavors);
  const terpenes = normalizeList(raw.terpenes);

  const needsSource = {
    thc: thc_range === null,
    cbd: cbd_range === null,
    source: source === null,
    effects: effects.length === 0,
    flavors: flavors.length === 0,
    terpenes: terpenes.length === 0,
    aka: aka.length === 0,
  };

  return {
    ...raw,
    name,
    slug,
    type: String(raw.type ?? '').trim().toLowerCase(),
    thc_range,
    cbd_range,
    summary: String(raw.summary ?? '').trim(),
    source,
    aka,
    effects,
    flavors,
    terpenes,
    needsSource,
  };
}

// Reads every *.json file in `dir`, merges the arrays in sorted filename order,
// and throws on malformed files or duplicate slugs across files.
export function loadStrains(dir) {
  const files = readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort();
  if (files.length === 0) throw new Error(`No strain data files found in ${dir}`);

  const seen = new Map();
  const strains = [];

  for (const file of files) {
    let parsed;
    try {
      parsed = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    } catch (err) {
      throw new Error(`Could not read ${file}: ${err.message}`);
    }
    if (!Array.isArray(parsed)) {
      throw new Error(`${file}: expected a JSON array of strain objects`);
    }
    for (const raw of parsed) {
      const strain = normalizeStrain(raw, file);
      if (seen.has(strain.slug)) {
        throw new Error(
          `Duplicate slug "${strain.slug}" in ${file} (already defined in ${seen.get(strain.slug)})`
        );
      }
      seen.set(strain.slug, file);
      strains.push(strain);
    }
  }
  return strains;
}

function hedgeLabel(tag, count, total) {
  const prefix = count / total >= HEDGE_THRESHOLD ? 'Commonly reported' : 'Some users report';
  return `${prefix} ${tag}`;
}

function tally(strains, key) {
  const counts = new Map();
  for (const strain of strains) {
    const values = Array.isArray(strain[key]) ? strain[key] : [];
    for (const value of new Set(values.map((v) => String(v).toLowerCase()))) {
      if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return counts;
}

function facetList(strains, key) {
  const total = strains.length || 1;
  return [...tally(strains, key).entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => ({ label: hedgeLabel(tag, count, total), tag, count }));
}

// Facets are derived from the loaded data only, so adding a strain introduces
// its tags without any template change.
export function deriveFacets(strains) {
  const present = new Set(strains.map((strain) => strain.type));
  const known = TYPE_ORDER.filter((type) => present.has(type));
  const extras = [...present].filter((type) => type && !TYPE_ORDER.includes(type)).sort();

  return {
    types: [...known, ...extras],
    effects: facetList(strains, 'effects'),
    flavors: facetList(strains, 'flavors'),
    cannabinoid: THC_BUCKETS.map((bucket) => ({ ...bucket })),
  };
}

function toLowerList(value) {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return list.map((item) => String(item).trim().toLowerCase()).filter(Boolean);
}

function searchHaystack(strain) {
  const parts = [
    strain.name,
    ...(Array.isArray(strain.aka) ? strain.aka : []),
    ...(Array.isArray(strain.effects) ? strain.effects : []),
    ...(Array.isArray(strain.flavors) ? strain.flavors : []),
    ...(Array.isArray(strain.terpenes) ? strain.terpenes : []),
    strain.summary,
  ];
  return parts.filter(Boolean).join(' ').toLowerCase();
}

// In-memory filter: AND across facets, OR within a facet. `q` matches name,
// aka, effects, flavors, terpenes and summary, case-insensitively.
export function applyFilters(strains, filters = {}) {
  const q = String(filters.q ?? '').trim().toLowerCase();
  const type = String(filters.type ?? '').trim().toLowerCase();
  const effects = toLowerList(filters.effects);
  const flavors = toLowerList(filters.flavors);
  const bucket = filters.cbd ? THC_BUCKETS.find((item) => item.id === filters.cbd) : null;

  return strains.filter((strain) => {
    if (type && strain.type !== type) return false;

    if (effects.length > 0) {
      const own = (strain.effects || []).map((v) => String(v).toLowerCase());
      if (!own.some((tag) => effects.includes(tag))) return false;
    }

    if (flavors.length > 0) {
      const own = (strain.flavors || []).map((v) => String(v).toLowerCase());
      if (!own.some((tag) => flavors.includes(tag))) return false;
    }

    if (bucket) {
      // Entries without a citable THC range cannot answer a range bucket.
      if (!strain.thc_range) return false;
      const min = strain.thc_range.min;
      if (!(min >= bucket.min && min < bucket.max)) return false;
    }

    if (q && !searchHaystack(strain).includes(q)) return false;
    return true;
  });
}

// Reads a location.search string (with or without the leading "?") into the
// documented filters shape. Repeated keys carry the multi-select facets.
export function readQuery(searchString = '') {
  const params = new URLSearchParams(String(searchString).replace(/^\?/, ''));
  const multi = (key) =>
    [...new Set(params.getAll(key).map((v) => v.trim().toLowerCase()).filter(Boolean))].sort();

  return {
    q: (params.get('q') ?? '').trim(),
    type: (params.get('type') ?? '').trim().toLowerCase(),
    effects: multi('effects'),
    flavors: multi('flavors'),
    cbd: (params.get('cbd') ?? '').trim(),
  };
}

// Inverse of readQuery. Returns '' when nothing is active, otherwise '?...'.
export function writeQuery(filters = {}) {
  const params = new URLSearchParams();
  const q = String(filters.q ?? '').trim();
  const type = String(filters.type ?? '').trim().toLowerCase();
  const cbd = String(filters.cbd ?? '').trim();

  if (q) params.set('q', q);
  if (type) params.set('type', type);
  for (const effect of [...toLowerList(filters.effects)].sort()) params.append('effects', effect);
  for (const flavor of [...toLowerList(filters.flavors)].sort()) params.append('flavors', flavor);
  if (cbd) params.set('cbd', cbd);

  const query = params.toString();
  return query ? `?${query}` : '';
}

// Splits ?strains=a,b,c into slugs, de-duplicating and clamping to MAX_COMPARE.
export function parseCompareSlugs(param) {
  const raw = String(param ?? '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean);
  const unique = [...new Set(raw)];
  return {
    slugs: unique.slice(0, MAX_COMPARE),
    clamped: unique.length > MAX_COMPARE,
  };
}
