import {
  plural,
  streakLabel,
  type Size,
  type StreakFlameContract,
} from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { FlameIcon } from './icons';

export interface StreakFlameProps
  extends
    StreakFlameContract,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof StreakFlameContract | 'children'> {}

const sizes: Record<Size, { icon: string; text: string }> = {
  sm: { icon: 'h-4 w-4', text: 'text-xs' },
  md: { icon: 'h-6 w-6', text: 'text-sm' },
  lg: { icon: 'h-10 w-10', text: 'text-lg' },
};

/** Lit flame for an active streak; dashed grey outline when `atRisk`. */
export const StreakFlame = forwardRef<HTMLSpanElement, StreakFlameProps>(
  (
    {
      days,
      atRisk = false,
      size = 'md',
      showCount = true,
      unit = ['day', 'days'],
      accessibilityLabel,
      className,
      ...rest
    },
    ref,
  ) => (
    <span
      ref={ref}
      role="img"
      aria-label={accessibilityLabel ?? streakLabel(days, atRisk)}
      data-at-risk={atRisk || undefined}
      className={cn('inline-flex items-center gap-1 font-semibold', sizes[size].text, className)}
      {...rest}
    >
      <FlameIcon
        lit={!atRisk}
        className={cn(sizes[size].icon, atRisk ? 'text-muted-foreground' : 'text-streak')}
      />
      {showCount ? (
        <span
          aria-hidden
          className={cn(
            'font-mono tabular-nums',
            atRisk ? 'text-muted-foreground' : 'text-foreground',
          )}
        >
          {days} {plural(days, unit)}
        </span>
      ) : null}
    </span>
  ),
);
StreakFlame.displayName = 'StreakFlame';
