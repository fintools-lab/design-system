# design-system

Design system de fintools-lab: tokens compartidos (DTCG + Style Dictionary), preset de Tailwind para web y tema para React Native, con componentes de gamificación.

Shared tokens and components for the gamification-finances **web** app (React + Tailwind) and **mobile** app (React Native CLI). One source of truth in [DTCG](https://www.designtokens.org/) JSON, built with [Style Dictionary](https://styledictionary.com/) into CSS variables, a typed JS module and React Native theme objects.

| Package                                                     | What it is                                                                                                                                                           |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@fintools-lab/tokens`](packages/tokens)                   | DTCG sources in `packages/tokens/tokens/*.json` → `tokens.css` (HSL triplets, shadcn-compatible, light + `.dark`), a TS/JS module, and `@fintools-lab/tokens/native` |
| [`@fintools-lab/tailwind-preset`](packages/tailwind-preset) | Tailwind 3 preset: every token as a class (`bg-income/10`, `text-xp`, `p-card`, `duration-celebration`) backed by the CSS variables                                  |
| [`@fintools-lab/ui-contracts`](packages/ui-contracts)       | Platform-neutral prop types (`XpBarContract`…) and small pure helpers (percent clamping, labels, number formatting) shared by both UI packages                       |
| [`@fintools-lab/ui-web`](packages/ui-web)                   | React + Tailwind components, with Storybook                                                                                                                          |
| [`@fintools-lab/ui-native`](packages/ui-native)             | React Native components (`View`/`StyleSheet` + `react-native-svg`)                                                                                                   |

Components, same props on both platforms: **Button**, **Card**, **ProgressBar**, and for gamification **XpBar**, **LevelBadge**, **StreakFlame**, **AchievementCard**, **CoinAmount**.

## Install

Published to GitHub Packages (see [Publishing](#publishing)):

```sh
# web
yarn add @fintools-lab/tokens @fintools-lab/tailwind-preset @fintools-lab/ui-web
# mobile
npm i @fintools-lab/tokens @fintools-lab/ui-native react-native-svg
```

Add an `.npmrc` next to the app's `package.json`:

```ini
@fintools-lab:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

To develop against a local checkout: `pnpm build` here, then `yarn add file:../design-system/packages/tokens` (or `pnpm pack` and install the tarball).

## Use from Tailwind (web)

```js
// tailwind.config.js
import { fintoolsPreset } from '@fintools-lab/tailwind-preset';

export default {
  presets: [fintoolsPreset],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    // the ui-web components ship Tailwind classes; let Tailwind see them
    './node_modules/@fintools-lab/ui-web/dist/**/*.js',
  ],
};
```

```css
/* src/index.css, before the @tailwind directives */
@import '@fintools-lab/tokens/css';
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Then use the classes you already know (`bg-income`, `text-xp`, `bg-chart-1`, `shadow-sm`, `rounded-lg`, `gap-gutter`) plus the new ones (`bg-coin`, `text-rarity-epic`, `bg-budget-exceeded`, `bg-xp-gradient`, `duration-celebration`, `min-h-touch-target`). Dark mode is the `.dark` class on a parent, same as today.

```tsx
import { XpBar, LevelBadge, StreakFlame, CoinAmount } from '@fintools-lab/ui-web';

<XpBar current={120} max={400} level={4} />
<LevelBadge level={4} />
<StreakFlame days={12} atRisk={!loggedToday} />
<CoinAmount amount={25} signed />
```

Where a class can't reach (Recharts fills, inline SVG, canvas), use the JS module. It replaces `src/lib/tokens.ts`:

```ts
import { cssVar, duration, type SemanticColor } from '@fintools-lab/tokens';

<Bar fill={cssVar('income')} />          // hsl(var(--income)), follows dark mode
<Cell stroke={cssVar('expense', 0.3)} />
```

## Use from React Native

Tokens only (replaces `src/theme/colors.ts`, `spacing.ts`, `typography.ts`):

```ts
import {
  colors,
  spacing,
  radius,
  fonts,
  text,
  motion,
  elevation,
  buildTheme,
} from '@fintools-lab/tokens/native';

const theme = buildTheme(isDark); // { dark, colors, space, spacing, radius, fonts, text, motion, elevation }
theme.colors.income; // '#158e58' light, '#4edfa2' dark
```

Components read the theme from `ThemeProvider` (light when there's none). Pass the app's own resolved mode so it keeps following the user's preference:

```tsx
import { ThemeProvider, XpBar, AchievementCard } from '@fintools-lab/ui-native';

<ThemeProvider dark={dark}>
  <XpBar current={120} max={400} level={4} />
  <AchievementCard
    code="FIRST_BUDGET"
    title="First budget"
    rarity="rare"
    unlockedAt={a.unlockedAt}
  />
</ThemeProvider>;
```

Fonts are not bundled: the app links the Hanken Grotesk and JetBrains Mono TTFs (`npx react-native-asset`) as it does today; `fonts`/`text` use the same per-weight family names (`HankenGrotesk-SemiBold`…).

Jest in the app needs `@fintools-lab` (and `react-native-svg`) in `transformIgnorePatterns`'s allow-list.

## Tokens

| Group                      | Tokens                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primitive colors (`--p-*`) | slate, zinc, emerald, mint, rose, red, amber, orange, yellow, sky, violet, deep-space surfaces                                                                                              |
| Surfaces                   | `background`, `foreground`, `card(-foreground)`, `popover(-foreground)`, `muted(-foreground)`, `border`, `input`, `ring`, `primary`, `secondary`, `accent`, `destructive` (+ `-foreground`) |
| Intent                     | `success`, `warning`, `info`, `danger` (+ `-foreground`, `-subtle`)                                                                                                                         |
| Finance                    | `income`, `expense`, `savings` (+ `-foreground`, `-subtle`), `amount-neutral`                                                                                                               |
| Budget status              | `budget-pending`, `budget-ok`, `budget-warning`, `budget-exceeded` (aliases of muted/success/warning/danger)                                                                                |
| Gamification               | `xp`, `level`, `streak`, `coin` (+ `-foreground`, `-subtle`), `xp-gradient-from/to`, `rarity-common/rare/epic/legendary`                                                                    |
| Charts                     | `chart-1…5`, `chart-income/expense/savings`                                                                                                                                                 |
| Typography                 | `font.family.sans/mono`, weights 400–700, sizes `xs…4xl`, text styles `display(-lg/md/sm)`, `title`, `heading`, `body(-strong)`, `label`, `caption`, `money(-lg/md/sm)`, native font faces  |
| Space & layout             | 4pt scale `0…16`; `gutter`, `card`, `stack`, `inline`, `container-pad`, `sidebar(-collapsed)`; native `card`/`gutter`; `size.touch-target` (44)                                             |
| Radius                     | `sm 4`, `md 6`, `lg 8` (= `--radius`), `xl 12`, `2xl 16`, `full`                                                                                                                            |
| Elevation                  | `shadow.xs/sm/md/lg` (web: tinted by `--foreground`; native: iOS `shadow*` + Android `elevation`), `z.*`                                                                                    |
| Motion                     | `duration.instant 75 / fast 150 / base 200 / slow 300 / celebration 600`, `easing.standard/emphasized`                                                                                      |

Hex values are the colors the web app renders today. A test (`packages/tokens/test`) compares the generated CSS with a snapshot of the web's `src/index.css`, so adopting the package on web is a visual no-op.

### Add a token

1. Edit the DTCG source in `packages/tokens/tokens/`:
   - a new color: add the primitive to `color.primitive.json` if needed, then the semantic name to **both** `color.semantic.light.json` and `color.semantic.dark.json` (the build fails if a theme is missing it):
     ```json
     "goal": { "$value": "{color.primitive.sky.600}" },
     "goal-foreground": { "$value": "{color.primitive.white}" }
     ```
   - spacing, radius, motion, typography and shadows live in their own files; use `{ "value": 16, "unit": "px" }` for dimensions.
2. `pnpm build`. You get `--goal` in `tokens.css`, `colors.light.goal` in JS, `colors.light.goal` in native, and `bg-goal` / `text-goal-foreground` from the Tailwind preset with no preset change (names ending in `-foreground`/`-subtle` nest under their base).
3. `pnpm test`. Color pairs used for text must pass WCAG AA; add `goal` to the pill list in `packages/tokens/test/tokens.test.ts` if it gets a `-foreground`.
4. `pnpm changeset`: a new token or changed value is **minor**, a rename/removal is **major**.

## Accessibility

- Components ship with roles and labels (`progressbar` with value text, labelled badges/flames/coins, `aria-busy` buttons) and never use color alone: rarity has a text label, an at-risk streak has a dashed grey flame **and** says so in its label, a locked achievement shows a lock.
- Web tests run axe on every component; native tests assert roles, labels and accessibility values. Small native buttons get `hitSlop` up to the 44pt touch target.
- Every label has an `accessibilityLabel`/text prop override for translations (defaults are English).
- Respect reduced motion: web transitions use `motion-reduce:`; the native components don't animate yet.
- CI checks WCAG contrast on tokens. Text pairs pass AA. Some filled-pill pairs inherited from the web app don't yet reach 4.5:1 (light `info` 2.9, `streak` 3.2, `destructive`/`danger` 3.8, `success`/`income` 4.2, `savings` 4.1; dark `info`/`savings` 2.9, `streak` 2.1, `level` 4.3). They're recorded with their current ratio in the test so they can't get worse, and the components avoid them (e.g. the streak badge is subtle background + foreground text). Fixing them changes how the app looks, so it's a design decision for a follow-up.

## Develop

```sh
pnpm install
pnpm build        # tokens first, then the packages that depend on them
pnpm test         # vitest (tokens, preset, contracts, ui-web) + jest/RNTL (ui-native)
pnpm lint && pnpm typecheck && pnpm format:check
pnpm storybook    # http://localhost:6006, theme switch in the toolbar
```

Node 22+, pnpm 10. CI (`.github/workflows/ci.yml`) runs build, lint, format, typecheck, test and builds Storybook on every PR. The repo uses `node-linker=hoisted` because React Native's Jest and Metro tooling expect a flat `node_modules`.

## Publishing

Packages publish to **GitHub Packages** under `@fintools-lab/*` (GitHub only accepts the owning org's scope). Releases are automated with [changesets](https://github.com/changesets/changesets):

1. In your PR, run `pnpm changeset`, pick the packages and the bump, and commit the generated file. CI fails if a PR changes a package without one.
2. When it merges, the **Release** workflow opens or updates a **"chore: version packages"** PR that bumps versions and writes changelogs.
3. Merging that PR publishes the new versions, using `GITHUB_TOKEN` (no secrets to add).

One-time org setting: **Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests"**, or the version PR can't be opened.

Installing needs the `.npmrc` from [Install](#install) with a token that has `read:packages`, even though the repo is public.

## Adoption

This PR doesn't touch the apps. Next PRs:

**Web (`gamification-finances`)**

1. Add `@fintools-lab/tokens` + `@fintools-lab/tailwind-preset`; `@import '@fintools-lab/tokens/css'` and delete the `:root`/`.dark` token blocks from `src/index.css`; replace the color/spacing/radius/motion/shadow/z-index `extend` in `tailwind.config.js` with `presets: [fintoolsPreset]`; make `src/lib/tokens.ts` re-export `cssVar`/`duration` from `@fintools-lab/tokens`. Should be a visual no-op (checked by the parity test here).
2. Swap `components/ui/level-badge.tsx` and `xp-progress-bar.tsx` for `@fintools-lab/ui-web` (`LevelBadge`, `XpBar`), and use `StreakFlame`, `AchievementCard`, `CoinAmount` in the profile/achievements screens. `LevelBadge`'s `xp` and `streak` tones look slightly different (filled / subtle background) because the old tinted text failed contrast.
3. Later: move `docs/design-system.md` rules for tokens here and link to Storybook.

**Mobile (`gamification-finances-mobile`)**

1. Add `@fintools-lab/tokens`; rebuild `src/theme` on `@fintools-lab/tokens/native` (`colors.light/dark`, `spacing`, `fonts`, `text`); delete the hand-copied hex palette. Radius names change: mobile `sm 6 / md 8 / lg 12 / xl 16 / pill` become `md / lg / xl / 2xl / full`. A few colors shift slightly to match the web (e.g. dark `danger` follows the web's `--destructive`, dark muted text `#bbcac0` → `#b0bfb8`).
2. Add `@fintools-lab/ui-native`, wrap the app in its `ThemeProvider dark={…}` from the preferences store, replace `XPProgressBar` with `XpBar`, and use the new gamification components. Add `@fintools-lab` to Jest's `transformIgnorePatterns`.

## Differences from the plan (`docs/architecture/design-system.md`, ADR-07)

- **Components live here too.** The plan keeps components in each app and promotes them later; this first version ships `@fintools-lab/ui-web` and `@fintools-lab/ui-native` with shared contracts, as requested. The apps can still keep their own components and only take tokens.
- **Separate `@fintools-lab/tailwind-preset` package** instead of `@fintools-lab/tokens/tailwind`, so the tokens package has no Tailwind dependency.
- **`@fintools-lab/ui-contracts` ships in phase 1** (it's what makes the two UI packages share props) and also holds the shared pure helpers.
- **Token sources live in `packages/tokens/tokens/`** instead of a root `tokens/` folder, so they ship inside the package.
- **Style Dictionary 5** instead of 4 (current major, same DTCG support).
- **Scope is `@fintools-lab`**, not `@fintools`, because GitHub Packages only accepts the owning org's scope (see [Publishing](#publishing)).
- **New tokens** beyond the plan's table: `coin` (+fg/subtle), `level-subtle`, `xp-subtle`, `streak-subtle`, `size.touch-target`, the radius scale `xl/2xl`. Elevation is named `shadow.xs…lg` (what the web uses) rather than `elevation.0…3`.
- **Not done yet:** contrast fixes for the pairs listed under Accessibility, Tailwind 4 `@theme` output, `@fintools-lab/icons`, and the plan's other components (`Text`, `Badge`, `TextField`, `Money`, `TransactionRow`, `XpGainChip`, `RewardToast`…).

## License

MIT
