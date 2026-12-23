// @fintools-lab/tailwind-preset — Tailwind v3 preset.
//
// Usage (tailwind.config.js):
//   presets: [require('@fintools-lab/tailwind-preset')]
// and import the variables once in your global CSS:
//   @import '@fintools-lab/tokens/css/variables.css';
//
// Colors are generated from the semantic token tree, so every color token gets
// a class automatically:  income.subtle  ->  bg-income-subtle, text-income-subtle/50, …
const { light } = require('@fintools-lab/tokens');

const isColor = (v) => typeof v === 'string' && v.startsWith('hsl(');
const cssVar = (path) => path.filter((p) => p !== 'DEFAULT').join('-');

/** Walk the token tree; keep only color leaves as hsl(var(--x) / <alpha-value>). */
function colorTree(node, path = []) {
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (isColor(value)) {
      out[key] = `hsl(var(--${cssVar([...path, key])}) / <alpha-value>)`;
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      const child = colorTree(value, [...path, key]);
      if (Object.keys(child).length) out[key] = child;
    }
  }
  return out;
}

// Primitives (p.*) stay private: components must use semantic colors.
const { p: _primitives, ...semantic } = light;

const mapEntries = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(k, v)]));
const varsFor = (group) => mapEntries(light[group], (k) => `var(--${group}-${k})`);

/** @type {Partial<import('tailwindcss').Config>} */
module.exports = {
  darkMode: ['class'],
  theme: {
    extend: {
      colors: colorTree(semantic),

      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },

      // Bento layout: w-sidebar, gap-gutter, p-card, px-container-pad, …
      spacing: { ...light.space },
      gridTemplateColumns: {
        bento: 'repeat(12, minmax(0, 1fr))',
      },

      fontFamily: mapEntries(light.font.family, (_, stack) => [...stack]),
      fontSize: mapEntries(light.text, (_, { fontSize, ...rest }) => [fontSize, rest]),

      transitionDuration: varsFor('dur'),
      transitionTimingFunction: varsFor('ease'),
      boxShadow: varsFor('shadow'),
      zIndex: varsFor('z'),
    },
  },
  plugins: [require('tailwindcss-animate')],
};
