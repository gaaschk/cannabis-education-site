import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { DISCLAIMER } from '../src/lib/library.js';

function gate(body) {
  const dir = mkdtempSync(join(tmpdir(), 'gate-'));
  mkdirSync(join(dir, 'dist', 'a'), { recursive: true });
  writeFileSync(join(dir, 'dist', '404.html'), DISCLAIMER);
  writeFileSync(join(dir, 'dist', 'a', 'index.html'), DISCLAIMER + body);
  return spawnSync(process.execPath, [resolve('scripts/verify.js')], { cwd: dir, encoding: 'utf8' });
}

test('P5: the gate accepts good links and catches broken ones, relative included', () => {
  assert.equal(gate('<a href="/a/">x</a><a href="../404.html">y</a><a href="https://example.org/z">z</a><a href="#main">m</a><a href="?q=1">q</a>').status, 0);
  for (const url of ['/nope/', 'nope.html', '../nope/']) assert.match(gate(`<a href="${url}">x</a>`).stderr, /broken link/, url);
});

test('P4: the gate catches dosing and medical wording', () => {
  for (const text of ['10 mg', '10 milligrams', 'Take 2 puffs', 'for relief', 'it treats', 'for anxiety']) assert.match(gate(text).stderr, /banned phrase/, text);
});
