import postcss from 'postcss';
import tailwind from 'tailwindcss';
import { describe, expect, it } from 'vitest';
import { buildColors, fintoolsPreset } from '../src';

describe('buildColors', () => {
  it('nests foreground/subtle under their base and groups chart/rarity/budget', () => {
    const c = buildColors([
      'card',
      'card-foreground',
      'xp',
      'xp-subtle',
      'xp-gradient-from',
      'chart-1',
      'rarity-epic',
      'ring',
    ]);
    expect(c).toEqual({
      card: {
        DEFAULT: 'hsl(var(--card) / <alpha-value>)',
        foreground: 'hsl(var(--card-foreground) / <alpha-value>)',
      },
      xp: {
        DEFAULT: 'hsl(var(--xp) / <alpha-value>)',
        subtle: 'hsl(var(--xp-subtle) / <alpha-value>)',
        'gradient-from': 'hsl(var(--xp-gradient-from) / <alpha-value>)',
      },
      chart: { 1: 'hsl(var(--chart-1) / <alpha-value>)' },
      rarity: { epic: 'hsl(var(--rarity-epic) / <alpha-value>)' },
      ring: 'hsl(var(--ring) / <alpha-value>)',
    });
  });
});

describe('preset', () => {
  it('generates the classes the apps use', async () => {
    const html =
      'bg-income/10 text-xp text-card-foreground bg-chart-1 text-rarity-legendary bg-budget-exceeded ' +
      'p-card gap-gutter w-sidebar rounded-lg shadow-sm duration-celebration ease-standard bg-xp-gradient ' +
      'text-money-lg font-mono z-modal bg-coin-subtle text-amount-neutral min-h-touch-target';
    const result = await postcss([
      tailwind({
        presets: [fintoolsPreset],
        content: [{ raw: html }],
        corePlugins: { preflight: false },
      }),
    ]).process('@tailwind utilities;', { from: undefined });
    const css = result.css;
    for (const cls of html.split(' ')) {
      expect(css, cls).toContain(`.${cls.replace('/', '\\/')}`);
    }
    expect(css).toContain('hsl(var(--income) / 0.1)');
    expect(css).toContain('var(--layout-card)');
  });
});
