import {
  fontFamily,
  semanticColorNames,
  textStyles,
  type SemanticColor,
} from '@fintools-lab/tokens';
import type { Config } from 'tailwindcss';

/** `bg-income/10` → `hsl(var(--income) / 0.1)` */
const v = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

/** Groups whose members have no base color of their own (`chart-1`, `rarity-epic`…). */
const GROUPS = ['chart', 'rarity', 'budget', 'amount'];

type ColorTree = Record<string, string | Record<string, string>>;

/**
 * Nests the flat semantic names the way shadcn does, so `card-foreground`
 * becomes `card.foreground` (class `text-card-foreground`) and `chart-1`
 * becomes `chart.1` (class `fill-chart-1`). Class names stay identical to the
 * flat names, which is what the web app already uses.
 */
export const buildColors = (names: readonly string[] = semanticColorNames): ColorTree => {
  const set = new Set(names);
  const tree: Record<string, Record<string, string>> = {};
  for (const name of names) {
    const parts = name.split('-');
    let base = name;
    let rest = 'DEFAULT';
    for (let i = parts.length - 1; i >= 1; i--) {
      const prefix = parts.slice(0, i).join('-');
      if (set.has(prefix) || (i === 1 && GROUPS.includes(prefix))) {
        base = prefix;
        rest = parts.slice(i).join('-');
        break;
      }
    }
    (tree[base] ??= {})[rest] = v(name);
  }
  return Object.fromEntries(
    Object.entries(tree).map(([k, group]) => {
      const keys = Object.keys(group);
      return [k, keys.length === 1 && keys[0] === 'DEFAULT' ? group.DEFAULT! : group];
    }),
  );
};

const rem = (px: number) => `${+(px / 16).toFixed(4)}rem`;
const textSize = (
  name: keyof typeof textStyles,
): [string, { lineHeight: string; letterSpacing?: string }] => {
  const s = textStyles[name];
  return [
    rem(s.fontSize),
    {
      lineHeight: String(s.lineHeight),
      ...(s.letterSpacing ? { letterSpacing: `${s.letterSpacing}em` } : {}),
    },
  ];
};

export const fintoolsPreset = {
  darkMode: ['class'],
  content: [],
  theme: {
    extend: {
      colors: buildColors(),
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      spacing: {
        gutter: 'var(--layout-gutter)',
        card: 'var(--layout-card)',
        stack: 'var(--layout-stack)',
        inline: 'var(--layout-inline)',
        'container-pad': 'var(--layout-container-pad)',
        sidebar: 'var(--layout-sidebar)',
        'sidebar-collapsed': 'var(--layout-sidebar-collapsed)',
        'touch-target': 'var(--size-touch-target)',
      },
      minHeight: { 'touch-target': 'var(--size-touch-target)' },
      minWidth: { 'touch-target': 'var(--size-touch-target)' },
      gridTemplateColumns: {
        bento: 'repeat(12, minmax(0, 1fr))',
      },
      fontFamily: {
        sans: [...fontFamily.sans],
        mono: [...fontFamily.mono],
      },
      fontSize: {
        'display-lg': textSize('display-lg'),
        'display-md': textSize('display-md'),
        'display-sm': textSize('display-sm'),
        'money-lg': textSize('money-lg'),
        'money-md': textSize('money-md'),
        'money-sm': textSize('money-sm'),
      },
      transitionDuration: {
        instant: 'var(--dur-instant)',
        fast: 'var(--dur-fast)',
        base: 'var(--dur-base)',
        slow: 'var(--dur-slow)',
        celebration: 'var(--dur-celebration)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        emphasized: 'var(--ease-emphasized)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      backgroundImage: {
        'xp-gradient':
          'linear-gradient(90deg, hsl(var(--xp-gradient-from)), hsl(var(--xp-gradient-to)))',
      },
      zIndex: {
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        overlay: 'var(--z-overlay)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
    },
  },
} satisfies Config;

export type { SemanticColor };
export default fintoolsPreset;
