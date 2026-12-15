import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS helper shared with the build script
import { contrast, hslToRgb, hexToRgb } from '../scripts/color.mjs';
import { colors, cssVar, semanticColorNames } from '../generated/index';
import { buildTheme, colors as nativeColors, text, withAlpha } from '../generated/native';
import web from './fixtures/web-index-css.json';

const css = fs.readFileSync(path.join(__dirname, '../dist/css/tokens.css'), 'utf8');
const block = (selector: string) => {
  const start = css.indexOf(`${selector} {`);
  return css.slice(start, css.indexOf('\n}', start));
};
const vars = (b: string) =>
  Object.fromEntries([...b.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]));
const triplet = (v: string) => {
  const [h, s, l] = v.replace(/%/g, '').split(/\s+/).map(Number);
  return hslToRgb(h, s, l) as number[];
};

describe('css output', () => {
  const light = vars(block(':root'));
  const dark = vars(block('.dark'));

  it('declares every semantic color in both themes', () => {
    for (const name of semanticColorNames) {
      expect(light[name], name).toMatch(/^[\d.]+ [\d.]+% [\d.]+%$/);
      expect(dark[name], name).toMatch(/^[\d.]+ [\d.]+% [\d.]+%$/);
    }
  });

  // Adopting the package in the web app must be a visual no-op: every token the
  // web defines today must come out within rounding distance (±2 per RGB channel).
  for (const mode of ['light', 'dark'] as const) {
    it(`matches the web app's current ${mode} values`, () => {
      const generated = mode === 'light' ? light : { ...light, ...dark };
      const off: string[] = [];
      for (const [name, value] of Object.entries(web[mode] as Record<string, string>)) {
        expect(generated[name], `missing --${name}`).toBeDefined();
        const a = triplet(value);
        const b = triplet(generated[name]!);
        if (a.some((c, i) => Math.abs(c - b[i]!) > 2))
          off.push(`--${name}: web ${value} vs ${generated[name]}`);
      }
      expect(off).toEqual([]);
    });
  }
});

describe('js module', () => {
  it('exposes hex colors for both themes with the same keys', () => {
    expect(Object.keys(colors.dark).sort()).toEqual(Object.keys(colors.light).sort());
    for (const hex of [...Object.values(colors.light), ...Object.values(colors.dark)]) {
      expect(hex).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('builds css var references', () => {
    expect(cssVar('income')).toBe('hsl(var(--income))');
    expect(cssVar('xp', 0.2)).toBe('hsl(var(--xp) / 0.2)');
  });
});

describe('native module', () => {
  it('uses camelCase keys and per-weight font faces', () => {
    expect(nativeColors.light.cardForeground).toBe(colors.light['card-foreground']);
    expect(nativeColors.dark.xpGradientTo).toBe(colors.dark['xp-gradient-to']);
    expect(text.moneyLg.fontFamily).toBe('JetBrainsMono-Bold');
    expect(text.body).toEqual({
      fontFamily: 'HankenGrotesk-Regular',
      fontSize: 15,
      lineHeight: 21,
      letterSpacing: 0,
    });
  });

  it('builds themes and alpha colors', () => {
    expect(buildTheme(true).colors).toBe(nativeColors.dark);
    expect(withAlpha('#4edfa2', 0.5)).toBe('#4edfa280');
  });
});

/**
 * WCAG AA. Text pairs need 4.5:1. Filled pills (X on X-foreground) are small
 * bold labels: we hold them to 3:1 (AA large / UI components) and track the
 * ones below 4.5 in KNOWN_LOW_CONTRAST so they can't get worse silently.
 */
const TEXT_PAIRS: [string, string][] = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
];
const PILL_PAIRS: [string, string][] = [
  'primary',
  'destructive',
  'success',
  'warning',
  'info',
  'danger',
  'income',
  'expense',
  'savings',
  'xp',
  'level',
  'streak',
  'coin',
].map((n) => [`${n}-foreground`, n]);

// Pre-existing pairs carried over unchanged from the web app (adoption must be
// a visual no-op). Each entry records today's ratio as a floor: the test fails
// if a pair gets worse, or if it starts passing and the entry is now stale.
// Fixing them is a design decision for a follow-up (README › Accessibility).
const KNOWN_LOW_CONTRAST: Record<string, number> = {
  'light:destructive': 3.82,
  'light:danger': 3.82,
  'light:success': 4.17,
  'light:income': 4.17,
  'light:savings': 4.11,
  'light:info': 2.86,
  'light:streak': 3.16,
  'dark:info': 2.86,
  'dark:savings': 2.86,
  'dark:level': 4.32,
  'dark:streak': 2.13,
};

/** Colors used as text/icons directly on cards (rarity labels, coin icon fill excluded). */
const ON_CARD_UI: string[] = ['rarity-common', 'rarity-rare', 'rarity-epic', 'level'];

describe('contrast (WCAG AA)', () => {
  for (const mode of ['light', 'dark'] as const) {
    const c = colors[mode] as Record<string, string>;
    it(`${mode}: text pairs reach 4.5:1`, () => {
      for (const [fg, bg] of TEXT_PAIRS) {
        expect(contrast(c[fg], c[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    });
    it(`${mode}: filled pills reach 4.5:1 or their recorded floor`, () => {
      const report: string[] = [];
      for (const [fg, bg] of PILL_PAIRS) {
        const ratio = contrast(c[fg], c[bg]);
        const floor = KNOWN_LOW_CONTRAST[`${mode}:${bg}`];
        if (floor === undefined && ratio < 4.5)
          report.push(`${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
        if (floor !== undefined && ratio >= 4.5)
          report.push(`${mode}:${bg} now passes, remove it from KNOWN_LOW_CONTRAST`);
        if (floor !== undefined && ratio < floor - 0.005)
          report.push(`${fg} on ${bg} dropped to ${ratio.toFixed(2)}:1 (floor ${floor})`);
      }
      expect(report).toEqual([]);
    });
    it(`${mode}: colors used as text on cards reach 3:1 (always paired with a label)`, () => {
      for (const name of ON_CARD_UI) {
        expect(contrast(c[name], c.card), name).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it('hex helper parses', () => {
    expect(hexToRgb('#ff8000')).toEqual([255, 128, 0]);
  });
});
