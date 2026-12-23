import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strainSchema, assertUniqueSlugs } from '../src/lib/schema.js';

const good = { name: 'A', slug: 'a', type: 'indica', summary: 'S.', thc_range: { min: 1, max: 2 } };
const rejects = (change) => assert.equal(strainSchema.safeParse({ ...good, ...change }).success, false, JSON.stringify(change));

test('D1: a good record passes and missing values are filled', () => {
  const s = strainSchema.parse({ ...good, source: null });
  assert.equal(s.source, '[NEEDS SOURCE]');
  assert.deepEqual(s.effects, []);
  assert.equal(s.cbd_range, null);
});

test('D1: bad records are rejected', () => {
  rejects({ type: 'x' });
  rejects({ slug: 'Not A Slug' });
  rejects({ name: '' });
  rejects({ name: '   ' });
  rejects({ summary: '   ' });
  rejects({ thc_range: { min: 30, max: 10 } });
  rejects({ thc_range: { min: -1, max: 10 } });
  rejects({ cbd_range: { min: 0, max: 101 } });
  rejects({ thc_rnage: { min: 1, max: 2 } });
  rejects({ thc_range: { min: 1, max: 2, mxa: 3 } });
  rejects({ effects: ['  '] });
});

test('D1: a blank source counts as missing', () => {
  assert.equal(strainSchema.parse({ ...good, source: '  ' }).source, '[NEEDS SOURCE]');
});

test('D1: duplicate slugs are rejected', () => {
  assert.throws(() => assertUniqueSlugs([good, good]), /Duplicate strain slug: a/);
});
