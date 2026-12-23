import { toPercent, type ProgressBarContract, type Size } from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { toneBg } from '../lib/tones';

export interface ProgressBarProps
  extends ProgressBarContract, Omit<HTMLAttributes<HTMLDivElement>, keyof ProgressBarContract> {
  /** Extra classes for the filled part (e.g. `bg-xp-gradient`). */
  indicatorClassName?: string;
}

const heights: Record<Size, string> = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max = 100,
      tone = 'primary',
      size = 'md',
      label,
      valueText,
      indicatorClassName,
      className,
      ...rest
    },
    ref,
  ) => {
    const percent = toPercent(value, max);
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max > 0 ? max : 100}
        aria-valuenow={Math.min(Math.max(value, 0), max > 0 ? max : 100)}
        aria-valuetext={valueText ?? `${Math.round(percent)}%`}
        className={cn(
          'relative w-full overflow-hidden rounded-full bg-muted',
          heights[size],
          className,
        )}
        {...rest}
      >
        <div
          data-testid="progress-indicator"
          className={cn(
            'h-full rounded-full transition-[width] duration-slow ease-emphasized motion-reduce:transition-none',
            toneBg[tone],
            indicatorClassName,
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    );
  },
);
ProgressBar.displayName = 'ProgressBar';
