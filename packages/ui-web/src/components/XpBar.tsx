import { xpLabel, type XpBarContract } from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { ProgressBar } from './ProgressBar';

export interface XpBarProps
  extends XpBarContract, Omit<HTMLAttributes<HTMLDivElement>, keyof XpBarContract> {}

/** "Lv. 4 → 5 · 120 / 400 XP" over a mint gradient bar. */
export const XpBar = forwardRef<HTMLDivElement, XpBarProps>(
  (
    {
      current,
      max,
      level,
      showLabels = true,
      size = 'md',
      levelPrefix = 'Lv.',
      unit = 'XP',
      accessibilityLabel,
      className,
      ...rest
    },
    ref,
  ) => (
    <div ref={ref} className={cn('flex w-full flex-col gap-1.5', className)} {...rest}>
      {showLabels ? (
        <div className="flex items-baseline justify-between text-xs" aria-hidden>
          <span className="text-muted-foreground">
            {levelPrefix} {level} → {level + 1}
          </span>
          <span className="font-mono tabular-nums text-foreground">
            {current} / {max} {unit}
          </span>
        </div>
      ) : null}
      <ProgressBar
        value={current}
        max={max}
        tone="xp"
        size={size}
        indicatorClassName="bg-xp-gradient"
        label={accessibilityLabel ?? `Level ${level} progress`}
        valueText={xpLabel({ current, max, level, unit })}
      />
    </div>
  ),
);
XpBar.displayName = 'XpBar';
