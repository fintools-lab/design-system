import type { Rarity } from './contracts';

/** Clamp `value/max` to 0–100. Non-finite or non-positive max → 0. */
export const toPercent = (value: number, max = 100): number => {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
};

export const plural = (n: number, [one, many]: [string, string]): string =>
  Math.abs(n) === 1 ? one : many;

export const formatNumber = (
  n: number,
  opts: { locale?: string; compact?: boolean; signed?: boolean } = {},
) =>
  new Intl.NumberFormat(opts.locale, {
    notation: opts.compact ? 'compact' : 'standard',
    maximumFractionDigits: opts.compact ? 1 : 0,
    signDisplay: opts.signed ? 'exceptZero' : 'auto',
  }).format(n);

export const xpLabel = (p: {
  current: number;
  max: number;
  level: number;
  unit?: string;
  levelPrefix?: string;
}) => `${p.levelPrefix ?? 'Level'} ${p.level}: ${p.current} of ${p.max} ${p.unit ?? 'XP'}`;

export const streakLabel = (days: number, atRisk = false) =>
  `${days}-day streak${atRisk ? ', at risk: log activity today to keep it' : ''}`;

export const coinLabel = (
  amount: number,
  unit: [string, string] = ['coin', 'coins'],
  locale?: string,
) => `${formatNumber(amount, { locale })} ${plural(amount, unit)}`;

export const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

export const toDate = (d?: string | Date): Date | undefined => {
  if (!d) return undefined;
  const date = d instanceof Date ? d : new Date(d);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

export const formatDate = (d: Date, locale?: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(d);
