// Decisions: docs/adr/0002, 0005. How to change things: docs/sop.md.
// Pure functions shared by the build and the browser.
export const DISCLAIMER = 'This content is educational only and is not medical advice. Laws vary by jurisdiction.';
export const MAX_COMPARE = 3;
export const THC_BUCKETS = [
  { id: 'under-15', label: 'Under 15%', min: 0, max: 15 },
  { id: '15-19', label: '15% to under 20%', min: 15, max: 20 },
  { id: '20-plus', label: '20% or higher', min: 20, max: Infinity },
];

const overlaps = (own, wanted) => !wanted.length || own.some((t) => wanted.includes(t));

// AND across facets, OR within a facet.
export function matches(s, { q = '', type = '', effects = [], flavors = [], thc = '' }) {
  if (type && s.type !== type) return false;
  if (!overlaps(s.effects, effects) || !overlaps(s.flavors, flavors)) return false;
  const bucket = THC_BUCKETS.find((b) => b.id === thc);
  if (bucket && !(s.thc_range && s.thc_range.min < bucket.max && s.thc_range.max >= bucket.min)) return false;
  const text = [s.name, ...s.aka, ...s.effects, ...s.flavors, ...s.terpenes, s.summary].join(' ').toLowerCase();
  return text.includes(q.trim().toLowerCase());
}

// Accepts ?strains=a,b and repeated ?strains=a&strains=b (what the form sends).
// Pass the known slugs so that unknown ids don't use up a place.
export function parseCompare(search, known) {
  const all = new URLSearchParams(search).getAll('strains').flatMap((v) => v.split(','));
  const unique = [...new Set(all.map((v) => v.trim()).filter((v) => v && (!known || known.includes(v))))];
  return { slugs: unique.slice(0, MAX_COMPARE), clamped: unique.length > MAX_COMPARE };
}

export const formatRange = (r) => (r ? `${r.min}–${r.max}%` : '[NEEDS SOURCE]');
