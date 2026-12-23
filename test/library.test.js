import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matches, parseCompare, formatRange } from '../src/lib/library.js';

const s = { name: 'Blue Dream', type: 'hybrid', aka: [], effects: ['upbeat'], flavors: ['berry'], terpenes: ['myrcene'], summary: 'Sweet.', thc_range: { min: 16, max: 24 } };

test('filters AND across facets, OR within one', () => {
  assert.ok(matches(s, {}));
  assert.ok(matches(s, { q: 'MYRCENE', type: 'hybrid', effects: ['calm', 'upbeat'], thc: '15-19' }));
  assert.ok(!matches(s, { type: 'hybrid', flavors: ['pine'] }));
  assert.ok(!matches({ ...s, thc_range: null }, { thc: '15-19' }));
});

test('L1: search reads every listed field and ignores case on both sides', () => {
  const t = { ...s, name: 'Namex', aka: ['Akax'], effects: ['Effx'], flavors: ['Flavx'], terpenes: ['Terpx'], summary: 'Summx.' };
  for (const q of ['NAMEX', 'akax', 'effx', 'flavx', 'terpx', 'summx']) assert.ok(matches(t, { q }), q);
  assert.ok(!matches(t, { q: 'absent' }));
});

test('L2: type filters, and a THC band matches any range that reaches into it', () => {
  assert.ok(!matches(s, { type: 'indica' }));
  const hits = (min, max) => ['under-15', '15-19', '20-plus'].filter((thc) => matches({ ...s, thc_range: { min, max } }, { thc }));
  assert.deepEqual(hits(16, 24), ['15-19', '20-plus']);
  assert.deepEqual(hits(10, 14), ['under-15']);
  assert.deepEqual(hits(14, 15), ['under-15', '15-19']);
  assert.deepEqual(hits(15, 19), ['15-19']);
  assert.deepEqual(hits(20, 27), ['20-plus']);
  assert.deepEqual(hits(15, 20), ['15-19', '20-plus']);
});

test('compare reads both URL forms, dedupes and caps at three', () => {
  assert.deepEqual(parseCompare('?strains=a,b,a'), { slugs: ['a', 'b'], clamped: false });
  assert.deepEqual(parseCompare('?strains=a&strains=&strains=c,d,e'), { slugs: ['a', 'c', 'd'], clamped: true });
});

test('missing range is marked', () => assert.equal(formatRange(null), '[NEEDS SOURCE]'));

test('C1: unknown ids are dropped before the three-strain limit', () => {
  const known = ['a', 'b', 'c', 'd'];
  assert.deepEqual(parseCompare('?strains=nope,a,b,c', known), { slugs: ['a', 'b', 'c'], clamped: false });
  assert.deepEqual(parseCompare('?strains=nope,a,b,c,d', known), { slugs: ['a', 'b', 'c'], clamped: true });
});
