import fs from 'fs';
import path from 'path';

const MISSING = "[NEEDS SOURCE]";

function loadJSONFiles(contentDir) {
  const files = fs.readdirSync(contentDir)
    .filter(f => f.endsWith('.json'))
    .sort();
  return files.map(f => {
    const data = JSON.parse(fs.readFileSync(path.join(contentDir, f), 'utf-8'));
    return data;
  });
}

export function loadStrains(contentDir) {
  const entries = loadJSONFiles(contentDir);
  return entries.map(normalizeStrain);
}

export function normalizeStrain(raw) {
  return {
    name: raw.name || '',
    slug: raw.slug || '',
    type: raw.type || 'unknown',
    thc_range: raw.thc_range !== undefined ? raw.thc_range : null,
    cbd_range: raw.cbd_range !== undefined ? raw.cbd_range : null,
    summary: raw.summary || '',
    aka: Array.isArray(raw.aka) ? raw.aka : [],
    effects: Array.isArray(raw.effects) ? raw.effects : [],
    flavors: Array.isArray(raw.flavors) ? raw.flavors : [],
    terpenes: Array.isArray(raw.terpenes) ? raw.terpenes : [],
    source: raw.source !== undefined ? raw.source : null
  };
}

export function fieldText(strain, key) {
  const value = strain[key];
  if (value === null || value === undefined) {
    return MISSING;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return MISSING;
    }
    return value.join(', ');
  }
  return String(value);
}

export function buildFacets(strains) {
  // Types
  const typeCounts = {};
  strains.forEach(s => {
    const t = s.type;
    if (t && t !== 'unknown') {
      typeCounts[t] = (typeCounts[t] || 0) + 1;
    }
  });
  const types = Object.entries(typeCounts)
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label));

  // Effects
  const effectCounts = {};
  strains.forEach(s => {
    (s.effects || []).forEach(e => {
      effectCounts[e] = (effectCounts[e] || 0) + 1;
    });
  });
  const effects = Object.entries(effectCounts)
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label));

  // Flavors
  const flavorCounts = {};
  strains.forEach(s => {
    (s.flavors || []).forEach(f => {
      flavorCounts[f] = (flavorCounts[f] || 0) + 1;
    });
  });
  const flavors = Object.entries(flavorCounts)
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label));

  // THC buckets
  const thcBuckets = {};
  strains.forEach(s => {
    if (s.thc_range && Array.isArray(s.thc_range) && s.thc_range.length === 2) {
      const label = `THC ${s.thc_range[0]}–${s.thc_range[1]}%`;
      thcBuckets[label] = (thcBuckets[label] || 0) + 1;
    } else {
      thcBuckets[MISSING] = (thcBuckets[MISSING] || 0) + 1;
    }
  });
  const thc = Object.entries(thcBuckets)
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label));

  // CBD buckets
  const cbdBuckets = {};
  strains.forEach(s => {
    if (s.cbd_range && Array.isArray(s.cbd_range) && s.cbd_range.length === 2) {
      const label = `CBD ${s.cbd_range[0]}–${s.cbd_range[1]}%`;
      cbdBuckets[label] = (cbdBuckets[label] || 0) + 1;
    } else {
      cbdBuckets[MISSING] = (cbdBuckets[MISSING] || 0) + 1;
    }
  });
  const cbd = Object.entries(cbdBuckets)
    .map(([value, count]) => ({ value, label: value, count }))
    .sort((a, b) => a.label.localeCompare(b.label));

  return { types, effects, flavors, thc, cbd };
}

export function parseQuery(searchParams) {
  let q = '', type = '', effects = [], flavors = [], thc = '', cbd = '';
  if (typeof searchParams === 'string') {
    const params = new URLSearchParams(searchParams);
    q = params.get('q') || '';
    type = params.get('type') || '';
    effects = params.getAll('effect') || [];
    flavors = params.getAll('flavor') || [];
    thc = params.get('thc') || '';
    cbd = params.get('cbd') || '';
  } else {
    q = searchParams.q || '';
    type = searchParams.type || '';
    effects = searchParams.effects || [];
    flavors = searchParams.flavors || [];
    thc = searchParams.thc || '';
    cbd = searchParams.cbd || '';
  }
  return { q, type, effects, flavors, thc, cbd };
}

export { MISSING };
