/**
 * Builds @fintools-lab/tokens from the DTCG sources in ./tokens.
 *
 * Style Dictionary parses the DTCG files, resolves aliases and applies our
 * transforms (HSL triplets for CSS, px → number for native). Two passes, one
 * per color mode, because light and dark define the same semantic keys.
 *
 * Outputs:
 *   dist/css/tokens.css     :root { --p-*, semantic HSL triplets, radius, motion… } .dark { … }
 *   dist/json/tokens.json   flat, resolved values (docs / tooling)
 *   generated/index.ts      typed JS module (compiled by tsup)
 *   generated/native.ts     React Native theme objects (compiled by tsup)
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';
import { hexToHslTriplet, hexAlpha, hexToRgb } from './color.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => path.join(root, 'tokens', f);
const shared = ['typography.json', 'space.json', 'radius.json', 'motion.json', 'elevation.json'];

StyleDictionary.registerTransform({
  name: 'fintools/color/hsl-triplet',
  type: 'value',
  filter: (t) => (t.$type ?? t.type) === 'color',
  transform: (t) => hexToHslTriplet(t.$value ?? t.value),
});

const load = async (mode) => {
  const sd = new StyleDictionary({
    source: [src('color.primitive.json'), src(`color.semantic.${mode}.json`), ...shared.map(src)],
    usesDtcg: true,
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: { transforms: ['name/kebab', 'fintools/color/hsl-triplet'] },
      raw: { transforms: ['name/kebab'] },
    },
  });
  const css = (await sd.getPlatformTokens('css')).allTokens;
  const raw = (await sd.getPlatformTokens('raw')).allTokens;
  return { css, raw };
};

const light = await load('light');
const dark = await load('dark');

// ── helpers ────────────────────────────────────────────────────────────────
const under = (tokens, ...prefix) => tokens.filter((t) => prefix.every((p, i) => t.path[i] === p));
const key = (t, depth) => t.path.slice(depth).join('-');
const val = (t) => t.$value ?? t.value;
const px = (d) => {
  if (typeof d === 'number') return d;
  if (typeof d === 'string') return parseFloat(d);
  if (d.unit === 'rem') return d.value * 16;
  return d.value;
};
const rem = (d) => {
  const n = px(d);
  return n === 0 ? '0' : n >= 9999 ? '9999px' : `${+(n / 16).toFixed(4)}rem`;
};
const ms = (d) => (typeof d === 'object' ? d.value : parseFloat(d));
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const bezier = (b) => `cubic-bezier(${b.join(', ')})`;
const fontList = (f) => f.map((x) => (/\s/.test(x) ? `"${x}"` : x)).join(', ');
const shadowCss = (layers, colorExpr) =>
  layers
    .map(
      (l) =>
        `${px(l.offsetX)}px ${px(l.offsetY)}px ${px(l.blur)}px ${px(l.spread)}px ${colorExpr(l.color)}`,
    )
    .join(', ');

const semanticKeys = under(light.raw, 'color', 'semantic').map((t) => key(t, 2));
const darkKeys = new Set(under(dark.raw, 'color', 'semantic').map((t) => key(t, 2)));
for (const k of semanticKeys) {
  if (!darkKeys.has(k)) throw new Error(`Semantic color "${k}" is missing from the dark theme`);
}
if (darkKeys.size !== semanticKeys.length) {
  throw new Error('The dark theme defines semantic colors that the light theme does not');
}

const semanticHex = (set) =>
  Object.fromEntries(under(set.raw, 'color', 'semantic').map((t) => [key(t, 2), val(t)]));
const lightHex = semanticHex(light);
const darkHex = semanticHex(dark);

// ── CSS ────────────────────────────────────────────────────────────────────
const cssLines = (set, { withPrimitives }) => {
  const out = [];
  if (withPrimitives) {
    out.push('  /* Primitive palette (HSL triplets). Do not use in components. */');
    for (const t of under(set.css, 'color', 'primitive'))
      out.push(`  --p-${key(t, 2)}: ${val(t)};`);
    out.push('');
  }
  out.push('  /* Semantic colors (HSL triplets, shadcn-compatible): hsl(var(--income) / 0.1) */');
  for (const t of under(set.css, 'color', 'semantic')) out.push(`  --${key(t, 2)}: ${val(t)};`);
  return out;
};

const shared_ = light.raw;
const sharedCss = [];
sharedCss.push('', '  /* Radius */', '  --radius: 0.5rem;');
for (const t of under(shared_, 'radius'))
  sharedCss.push(`  --radius-${key(t, 1)}: ${rem(val(t))};`);
sharedCss.push('', '  /* Layout */');
for (const t of under(shared_, 'layout').filter((t) => t.path[1] !== 'native'))
  sharedCss.push(`  --layout-${key(t, 1)}: ${rem(val(t))};`);
sharedCss.push(`  --size-touch-target: ${rem(val(under(shared_, 'size', 'touch-target')[0]))};`);
sharedCss.push('', '  /* Typography */');
for (const t of under(shared_, 'font', 'family'))
  sharedCss.push(`  --font-${key(t, 2)}: ${fontList(val(t))};`);
sharedCss.push('', '  /* Motion */');
for (const t of under(shared_, 'duration'))
  sharedCss.push(`  --dur-${key(t, 1)}: ${ms(val(t))}ms;`);
for (const t of under(shared_, 'easing'))
  sharedCss.push(`  --ease-${key(t, 1)}: ${bezier(val(t))};`);
sharedCss.push('', '  /* Elevation (tinted with the current foreground) */');
for (const t of under(shared_, 'shadow'))
  sharedCss.push(
    `  --shadow-${key(t, 1)}: ${shadowCss(val(t), (c) => `hsl(var(--foreground) / ${hexAlpha(c)})`)};`,
  );
sharedCss.push('', '  /* Z-index */');
for (const t of under(shared_, 'z')) sharedCss.push(`  --z-${key(t, 1)}: ${val(t)};`);

const header = `/**\n * @fintools-lab/tokens — generated by Style Dictionary from tokens/*.json.\n * Do not edit by hand.\n */\n`;
const css = `${header}
:root {
${cssLines(light, { withPrimitives: true }).join('\n')}
${sharedCss.join('\n')}
}

.dark {
  color-scheme: dark;
${cssLines(dark, { withPrimitives: false }).join('\n')}
}
`;

// ── JS / TS ────────────────────────────────────────────────────────────────
const obj = (entries) => Object.fromEntries(entries);
const primitives = {};
for (const t of under(light.raw, 'color', 'primitive')) {
  let cur = primitives;
  const p = t.path.slice(2);
  p.slice(0, -1).forEach((seg) => (cur = cur[seg] ??= {}));
  cur[p.at(-1)] = val(t);
}
const space = obj(under(light.raw, 'space').map((t) => [key(t, 1), px(val(t))]));
const layout = obj(
  under(light.raw, 'layout')
    .filter((t) => t.path[1] !== 'native')
    .map((t) => [key(t, 1), px(val(t))]),
);
const layoutNative = obj(under(light.raw, 'layout', 'native').map((t) => [key(t, 2), px(val(t))]));
const radius = obj(under(light.raw, 'radius').map((t) => [key(t, 1), px(val(t))]));
const fontFamily = obj(under(light.raw, 'font', 'family').map((t) => [key(t, 2), val(t)]));
const fontWeight = obj(under(light.raw, 'font', 'weight').map((t) => [key(t, 2), val(t)]));
const fontSize = obj(under(light.raw, 'font', 'size').map((t) => [key(t, 2), px(val(t))]));
const fontFace = obj(under(light.raw, 'font', 'face').map((t) => [key(t, 2), val(t)]));
const textStyles = obj(
  under(light.raw, 'text').map((t) => {
    const v = val(t);
    return [
      key(t, 1),
      {
        fontFamily: v.fontFamily,
        fontWeight: v.fontWeight,
        fontSize: px(v.fontSize),
        lineHeight: v.lineHeight,
        letterSpacing: v.letterSpacing.value,
      },
    ];
  }),
);
const duration = obj(under(light.raw, 'duration').map((t) => [key(t, 1), ms(val(t))]));
const easing = obj(under(light.raw, 'easing').map((t) => [key(t, 1), val(t)]));
const shadow = obj(
  under(light.raw, 'shadow').map((t) => [
    key(t, 1),
    shadowCss(val(t), (c) => {
      const [r, g, b] = hexToRgb(c);
      return `rgb(${r} ${g} ${b} / ${hexAlpha(c)})`;
    }),
  ]),
);
const zIndex = obj(under(light.raw, 'z').map((t) => [key(t, 1), val(t)]));
const touchTarget = px(val(under(light.raw, 'size', 'touch-target')[0]));

const J = (v) => JSON.stringify(v, null, 2);
const camelColors = (m) => obj(Object.entries(m).map(([k, v]) => [camel(k), v]));
const tsHeader = `// Generated by scripts/build.mjs from tokens/*.json. Do not edit by hand.\n/* eslint-disable */\n`;

const indexTs = `${tsHeader}
/** Every semantic color, in kebab-case (the CSS variable / Tailwind name). */
export const semanticColorNames = ${J(semanticKeys)} as const;

export type SemanticColor = (typeof semanticColorNames)[number];

/** Semantic colors as hex, per theme, keyed by kebab-case name. */
export const colors: { light: Record<SemanticColor, string>; dark: Record<SemanticColor, string> } = ${J({ light: lightHex, dark: darkHex })};

/** Primitive palette as hex. Prefer semantic colors in components. */
export const primitives = ${J(primitives)} as const;

/** \`hsl(var(--token))\` for places a Tailwind class can't reach (charts, SVG, canvas). Follows dark mode. */
export const cssVar = (token: SemanticColor, alpha = 1): string =>
  alpha === 1 ? \`hsl(var(--\${token}))\` : \`hsl(var(--\${token}) / \${alpha})\`;

/** Spacing scale in px (Tailwind numeric keys). */
export const space = ${J(space)} as const;

/** Semantic layout spacing in px (web bento layout). */
export const layout = ${J(layout)} as const;

/** Radius in px. */
export const radius = ${J(radius)} as const;

export const fontFamily = ${J(fontFamily)} as const;
export const fontWeight = ${J(fontWeight)} as const;
/** Font sizes in px. */
export const fontSize = ${J(fontSize)} as const;
/** Named text styles. fontSize in px, lineHeight unitless, letterSpacing in em. */
export const textStyles = ${J(textStyles)} as const;
export type TextStyleName = keyof typeof textStyles;

/** Durations in ms. */
export const duration = ${J(duration)} as const;
/** Cubic-bezier control points. */
export const easing = ${J(easing)} as const;
/** Box-shadow strings with fixed (light-theme) colors. The CSS variables tint by --foreground instead. */
export const shadow = ${J(shadow)} as const;
export const zIndex = ${J(zIndex)} as const;
/** Minimum touch target in px. */
export const touchTarget = ${touchTarget};

export const tokens = {
  colors,
  primitives,
  space,
  layout,
  radius,
  fontFamily,
  fontWeight,
  fontSize,
  textStyles,
  duration,
  easing,
  shadow,
  zIndex,
  touchTarget,
} as const;
`;

// ── React Native ───────────────────────────────────────────────────────────
const faceFor = (family, weight) => {
  const isMono = family[0] === fontFamily.mono[0];
  if (isMono) return weight >= 700 ? fontFace['mono-bold'] : fontFace['mono-medium'];
  return (
    { 400: fontFace['sans-regular'], 500: fontFace['sans-medium'], 600: fontFace['sans-semibold'] }[
      weight
    ] ?? fontFace['sans-bold']
  );
};
const nativeText = obj(
  Object.entries(textStyles).map(([k, s]) => [
    camel(k),
    {
      fontFamily: faceFor(s.fontFamily, s.fontWeight),
      fontSize: s.fontSize,
      lineHeight: Math.round(s.fontSize * s.lineHeight),
      letterSpacing: +(s.letterSpacing * s.fontSize).toFixed(2),
    },
  ]),
);
const androidElevation = { xs: 1, sm: 2, md: 4, lg: 8 };
const nativeElevation = obj(
  under(light.raw, 'shadow').map((t) => {
    const layers = val(t);
    const l = layers.reduce((a, b) => (px(b.blur) > px(a.blur) ? b : a));
    return [
      key(t, 1),
      {
        shadowColor: l.color.slice(0, 7),
        shadowOffset: { width: px(l.offsetX), height: px(l.offsetY) },
        shadowOpacity: Math.min(1, +(hexAlpha(l.color) * 2).toFixed(2)),
        shadowRadius: px(l.blur) / 2,
        elevation: androidElevation[key(t, 1)] ?? 0,
      },
    ];
  }),
);

const nativeTs = `${tsHeader}
/** Semantic color names in camelCase (React Native style keys). */
export type ThemeColorName = ${semanticKeys.map((k) => `'${camel(k)}'`).join(' | ')};
export type ThemeColors = Record<ThemeColorName, string>;

/** Semantic colors as hex for each theme. RN has no CSS variables: pick one in your ThemeProvider. */
export const colors: { light: ThemeColors; dark: ThemeColors } = ${J({ light: camelColors(lightHex), dark: camelColors(darkHex) })};

/** Primitive palette as hex. Prefer semantic colors in components. */
export const palette = ${J(primitives)} as const;

/** 4pt spacing scale (dp), Tailwind numeric keys. */
export const space = ${J(space)} as const;

/** Named spacing used by the mobile app (dp). */
export const spacing = ${J({
  xxs: space['0.5'],
  xs: space['1'],
  sm: space['2'],
  md: space['3'],
  lg: space['4'],
  xl: space['6'],
  xxl: space['8'],
  card: layoutNative.card,
  gutter: layoutNative.gutter,
})} as const;

/** Radius (dp). */
export const radius = ${J(radius)} as const;

/** Font family names per weight (link the TTFs with react-native-asset). */
export const fonts = ${J({
  regular: fontFace['sans-regular'],
  medium: fontFace['sans-medium'],
  semibold: fontFace['sans-semibold'],
  bold: fontFace['sans-bold'],
  mono: fontFace['mono-medium'],
  monoBold: fontFace['mono-bold'],
})} as const;

/** Text styles ready for StyleSheet (fontSize/lineHeight in dp). */
export const text = ${J(nativeText)} as const;
export type TextVariant = keyof typeof text;

export const motion = ${J({ duration, easing })} as const;

/** Shadow presets (iOS shadow* + Android elevation). */
export const elevation = ${J(nativeElevation)} as const;

/** Minimum touch target (dp). */
export const touchTarget = ${touchTarget};

/** \`#rrggbb\` + alpha (0–1) → \`#rrggbbaa\`, for tinted chips and tracks. */
export const withAlpha = (hex: string, alpha: number): string => {
  const a = Math.round(Math.min(1, Math.max(0, alpha)) * 255)
    .toString(16)
    .padStart(2, '0');
  return \`\${hex.slice(0, 7)}\${a}\`;
};

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  space: typeof space;
  spacing: typeof spacing;
  radius: typeof radius;
  fonts: typeof fonts;
  text: typeof text;
  motion: typeof motion;
  elevation: typeof elevation;
}

export const buildTheme = (dark: boolean): Theme => ({
  dark,
  colors: dark ? colors.dark : colors.light,
  space,
  spacing,
  radius,
  fonts,
  text,
  motion,
  elevation,
});

export const lightTheme: Theme = buildTheme(false);
export const darkTheme: Theme = buildTheme(true);
`;

const flat = {
  color: { light: lightHex, dark: darkHex, primitive: primitives },
  space,
  layout,
  radius,
  fontFamily,
  fontWeight,
  fontSize,
  textStyles,
  duration,
  easing,
  shadow,
  zIndex,
  touchTarget,
};

await fs.mkdir(path.join(root, 'dist/css'), { recursive: true });
await fs.mkdir(path.join(root, 'dist/json'), { recursive: true });
await fs.mkdir(path.join(root, 'generated'), { recursive: true });
await fs.writeFile(path.join(root, 'dist/css/tokens.css'), css);
await fs.writeFile(path.join(root, 'dist/json/tokens.json'), J(flat) + '\n');
await fs.writeFile(path.join(root, 'generated/index.ts'), indexTs);
await fs.writeFile(path.join(root, 'generated/native.ts'), nativeTs);
console.log(`tokens: ${semanticKeys.length} semantic colors × 2 themes → css, json, ts, native`);
