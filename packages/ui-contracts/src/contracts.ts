import type { ReactNode } from 'react';

/**
 * Prop contracts shared by web and native. Each platform component accepts
 * `Contract & PlatformExtras` (className/HTML attrs on web, style/testID on
 * native), so a screen can be ported by changing the import, not the props.
 *
 * Rules: no platform types here (no CSSProperties, no ViewStyle), callbacks
 * are platform-neutral (`onPress`), and every visual-only signal has a text
 * equivalent (`accessibilityLabel` or visible text).
 */

export type Size = 'sm' | 'md' | 'lg';

/** Colors a component may be tinted with. Each maps to a semantic token. */
export type Tone =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'income'
  | 'expense'
  | 'savings'
  | 'xp'
  | 'level'
  | 'streak'
  | 'coin';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

// ── Primitives ──────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';

export interface ButtonContract {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: Size;
  /** Shows a spinner, disables the button and sets aria-busy. */
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Required when the button has no visible text (icon-only). */
  accessibilityLabel?: string;
  onPress?: () => void;
}

export interface CardContract {
  children?: ReactNode;
  /** `default` = card surface; `muted` = recessed; `outline` = transparent with border. */
  variant?: 'default' | 'muted' | 'outline';
  padding?: 'none' | Size;
  /** Adds the resting shadow (`shadow-xs`). */
  elevated?: boolean;
}

export interface ProgressBarContract {
  value: number;
  /** Defaults to 100. */
  max?: number;
  tone?: Tone;
  size?: Size;
  /** Accessible name, e.g. "Food budget". Required: a bar alone says nothing. */
  label: string;
  /** Overrides the announced value, e.g. "$320 of $400". */
  valueText?: string;
}

// ── Gamification ────────────────────────────────────────────────────────────

export interface XpBarContract {
  /** XP earned inside the current level. */
  current: number;
  /** XP needed to reach the next level. */
  max: number;
  level: number;
  /** Shows "Lv. 4 → 5" and "120 / 400 XP" above the bar. Default true. */
  showLabels?: boolean;
  size?: Size;
  /** Text for the level prefix. Default "Lv.". */
  levelPrefix?: string;
  /** Unit after the numbers. Default "XP". */
  unit?: string;
  /** Overrides the accessible label (for translations). */
  accessibilityLabel?: string;
}

export interface LevelBadgeContract {
  level: number;
  tone?: 'level' | 'xp' | 'streak';
  size?: Size;
  /** Default "Lv.". */
  prefix?: string;
  showIcon?: boolean;
  /** Overrides the accessible label (default "Level N"). */
  accessibilityLabel?: string;
}

export interface StreakFlameContract {
  days: number;
  /** Today's activity is missing: the flame goes grey and the label says so. */
  atRisk?: boolean;
  size?: Size;
  /** Show "12 days" next to the flame. Default true. */
  showCount?: boolean;
  /** Singular/plural unit for the visible count. Default ["day", "days"]. */
  unit?: [singular: string, plural: string];
  /** Overrides the accessible label (for translations). */
  accessibilityLabel?: string;
}

export interface AchievementProgress {
  current: number;
  target: number;
}

export interface AchievementCardContract {
  /** Stable id from the API (e.g. "FIRST_BUDGET"). */
  code: string;
  title: string;
  description?: string;
  rarity?: Rarity;
  /** ISO date string or Date. Locked when absent. */
  unlockedAt?: string | Date;
  /** Progress toward unlocking, shown while locked. */
  progress?: AchievementProgress;
  /** Optional icon (emoji/text on both platforms, or a platform element). */
  icon?: ReactNode;
  /** Locale for the unlock date. Default the runtime locale. */
  locale?: string;
}

export interface CoinAmountContract {
  amount: number;
  size?: Size;
  /** Prefix + for positive amounts (rewards). */
  signed?: boolean;
  showIcon?: boolean;
  /** Abbreviate large numbers: 12.5K. */
  compact?: boolean;
  locale?: string;
  /** Unit for screen readers. Default ["coin", "coins"]. */
  unit?: [singular: string, plural: string];
  /** Overrides the accessible label (for translations). */
  accessibilityLabel?: string;
}
