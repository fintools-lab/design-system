const { test } = require('node:test');
const assert = require('node:assert/strict');
const postcss = require('postcss');
const tailwind = require('tailwindcss');
const preset = require('..');

async function compile(classes) {
  const config = { presets: [preset], content: [{ raw: classes }], corePlugins: { preflight: false } };
  const { css } = await postcss([tailwind(config)]).process('@tailwind utilities;', { from: undefined });
  return css;
}

test('semantic colors map to CSS vars with alpha support', async () => {
  const css = await compile('bg-income text-xp-foreground bg-income/10 border-chart-1');
  assert.match(css, /hsl\(var\(--income\) \/ var\(--tw-bg-opacity/);
  assert.match(css, /hsl\(var\(--income\) \/ 0\.1\)/);
  assert.match(css, /var\(--xp-foreground\)/);
  assert.match(css, /var\(--chart-1\)/);
});

test('primitives are not exposed as classes', async () => {
  assert.equal(preset.theme.extend.colors.p, undefined);
});

test('layout, type, motion and elevation scales', async () => {
  const css = await compile('w-sidebar gap-gutter text-money-lg font-mono duration-fast ease-standard shadow-md z-modal rounded-lg grid-cols-bento');
  for (const re of [/width: 260px/, /gap: 1\.5rem/, /font-size: 2rem/, /JetBrains Mono/, /var\(--dur-fast\)/,
    /var\(--ease-standard\)/, /var\(--shadow-md\)/, /z-index: var\(--z-modal\)/, /var\(--radius\)/, /repeat\(12/]) {
    assert.match(css, re);
  }
});
