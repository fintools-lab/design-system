# design-system

Design system de fintools-lab: tokens compartidos (DTCG + Style Dictionary), preset de Tailwind para web y tema para React Native, con componentes de gamificación.

## Packages

| Package | What it is |
|---|---|
| [`@fintools-lab/tokens`](packages/tokens) | Single source of truth. DTCG JSON in `src/`, built by Style Dictionary into CSS variables, JSON and JS. |
| [`@fintools-lab/tailwind-preset`](packages/tailwind-preset) | Tailwind v3 preset. Color classes are generated from the tokens, so any new color token becomes a class. |

## Development (pnpm)

```bash
pnpm install
pnpm build   # tokens → packages/tokens/dist
pnpm test    # build + tests
```

### Releasing

1. In your PR, run `pnpm changeset` and commit the generated file. CI fails if a PR changes a package without one.
2. On merge to `main`, the **Release** workflow opens or updates a **"chore: version packages"** PR that bumps versions and changelogs.
3. Merging that PR publishes `@fintools-lab/*` to GitHub Packages.

Consuming apps need this `.npmrc`, with a token that has `read:packages`:

```
@fintools-lab:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### Editing tokens

- `packages/tokens/src/base/color.json`: primitive palette (`p.*`). Private; components never use it directly.
- `packages/tokens/src/themes/light.json`: semantic tokens, emitted on `:root`.
- `packages/tokens/src/themes/dark.json`: overrides only, emitted on `.dark`.
- `packages/tokens/src/base/*.json`: radius, spacing, motion, shadows, z-index, typography.

Colors must be written as `hsl(H S% L%)`. A `DEFAULT` key maps to the bare name: `income.DEFAULT` → `--income` → `bg-income`.

## Using it in an app (Tailwind v3: Vite / Next.js)

```bash
pnpm add -D @fintools-lab/tailwind-preset @fintools-lab/tokens
```

```js
// tailwind.config.js
export default {
  presets: [require('@fintools-lab/tailwind-preset')],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
};
```

```css
/* index.css / globals.css (before the @tailwind directives) */
@import '@fintools-lab/tokens/css/variables.css';
@tailwind base;
@tailwind components;
@tailwind utilities;
```

You then get `bg-income`, `text-xp`, `bg-expense-subtle/50`, `w-sidebar`, `gap-gutter`, `text-money-lg`, `duration-fast`, `shadow-md`, `z-modal`, … Dark mode switches when `.dark` is on `<html>`.

The app still loads its own fonts (Hanken Grotesk, JetBrains Mono).

### Local development against an app (before publishing)

```jsonc
// app package.json
"@fintools-lab/tokens": "link:../design-system/packages/tokens",
"@fintools-lab/tailwind-preset": "link:../design-system/packages/tailwind-preset"
```

### JS access to tokens (charts, React Native)

```ts
import { light, dark } from '@fintools-lab/tokens';
light.income.DEFAULT; // "hsl(153 74% 32%)"
```
