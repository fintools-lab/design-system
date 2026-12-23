import type { Tone } from '@fintools-lab/ui-contracts';

// Full class names (no string building) so Tailwind's content scanner finds them.
export const toneBg: Record<Tone, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
  income: 'bg-income',
  expense: 'bg-expense',
  savings: 'bg-savings',
  xp: 'bg-xp',
  level: 'bg-level',
  streak: 'bg-streak',
  coin: 'bg-coin',
};
