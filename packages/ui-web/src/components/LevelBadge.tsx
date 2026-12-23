import type { LevelBadgeContract, Size } from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { FlameIcon, SparklesIcon } from './icons';

export interface LevelBadgeProps
  extends
    LevelBadgeContract,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof LevelBadgeContract | 'children'> {}

// Filled level/xp pills pass AA; streak orange doesn't with white text, so the
// streak tone uses a subtle background, foreground text and an orange icon.
const tones = {
  level: { pill: 'bg-level text-level-foreground', icon: '' },
  xp: { pill: 'bg-xp text-xp-foreground', icon: '' },
  streak: { pill: 'bg-streak-subtle text-foreground', icon: 'text-streak' },
};
const sizes: Record<Size, string> = {
  sm: 'px-2 py-0.5 text-[11px] gap-0.5',
  md: 'px-2.5 py-1 text-xs gap-1',
  lg: 'px-3 py-1.5 text-sm gap-1',
};

export const LevelBadge = forwardRef<HTMLSpanElement, LevelBadgeProps>(
  (
    {
      level,
      tone = 'level',
      size = 'md',
      prefix = 'Lv.',
      showIcon = true,
      accessibilityLabel,
      className,
      ...rest
    },
    ref,
  ) => {
    const Icon = tone === 'streak' ? FlameIcon : SparklesIcon;
    return (
      <span
        ref={ref}
        role="img"
        aria-label={accessibilityLabel ?? `Level ${level}`}
        className={cn(
          'inline-flex items-center rounded-full font-semibold',
          tones[tone].pill,
          sizes[size],
          className,
        )}
        {...rest}
      >
        {showIcon ? <Icon className={cn('h-[1.1em] w-[1.1em]', tones[tone].icon)} /> : null}
        <span aria-hidden>
          {prefix} {level}
        </span>
      </span>
    );
  },
);
LevelBadge.displayName = 'LevelBadge';
