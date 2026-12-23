import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { light, dark } from '../dist/js/index.js';

const css = await readFile(new URL('../dist/css/variables.css', import.meta.url), 'utf8');
const block = (sel) => css.split(`${sel} {`)[1].split('}')[0];

test('light vars are HSL triplets on :root', () => {
  assert.match(block(':root'), /--background: 0 0% 100%;/);
  assert.match(block(':root'), /--income-foreground: 0 0% 100%;/);
});

test('semantic tokens keep references to primitives', () => {
  assert.match(block(':root'), /--income: var\(--p-emerald-600\);/);
  assert.match(block('.dark'), /--primary: var\(--p-mint-500\);/);
});

test('.dark only contains overrides', () => {
  assert.doesNotMatch(block('.dark'), /^\s*--(p-|z-|space-|dur-|radius:)/m);
});

test('JS export resolves values per theme', () => {
  assert.equal(light.income.DEFAULT, 'hsl(153 74% 32%)');
  assert.equal(dark.income.DEFAULT, 'hsl(155 69% 59%)');
  assert.equal(dark.z.modal, 1300); // non-overridden tokens inherited
});
