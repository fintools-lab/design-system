import {
  formatDate,
  RARITY_LABEL,
  toDate,
  type AchievementCardContract,
  type Rarity,
} from '@fintools-lab/ui-contracts';
import { forwardRef, useId, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { Card } from './Card';
import { LockIcon, TrophyIcon } from './icons';
import { ProgressBar } from './ProgressBar';

export interface AchievementCardProps
  extends
    AchievementCardContract,
    Omit<HTMLAttributes<HTMLDivElement>, keyof AchievementCardContract | 'children'> {
  /** Text for the locked state. Default "Locked". */
  lockedLabel?: string;
  /** Prefix for the unlock date. Default "Unlocked". */
  unlockedLabel?: string;
}

const rarityText: Record<Rarity, string> = {
  common: 'text-rarity-common',
  rare: 'text-rarity-rare',
  epic: 'text-rarity-epic',
  legendary: 'text-foreground',
};
const rarityRing: Record<Rarity, string> = {
  common: 'ring-rarity-common/40',
  rare: 'ring-rarity-rare/50',
  epic: 'ring-rarity-epic/50',
  legendary: 'ring-rarity-legendary',
};
const rarityDot: Record<Rarity, string> = {
  common: 'bg-rarity-common',
  rare: 'bg-rarity-rare',
  epic: 'bg-rarity-epic',
  legendary: 'bg-rarity-legendary',
};

/** One achievement. Locked achievements are grey with a lock and, if given, progress. */
export const AchievementCard = forwardRef<HTMLDivElement, AchievementCardProps>(
  (
    {
      code,
      title,
      description,
      rarity = 'common',
      unlockedAt,
      progress,
      icon,
      locale,
      lockedLabel = 'Locked',
      unlockedLabel = 'Unlocked',
      className,
      ...rest
    },
    ref,
  ) => {
    const titleId = useId();
    const date = toDate(unlockedAt);
    const locked = !date;
    return (
      <Card
        ref={ref}
        padding="md"
        role="article"
        aria-labelledby={titleId}
        data-code={code}
        data-locked={locked || undefined}
        className={cn('flex gap-3', className)}
        {...rest}
      >
        <div
          aria-hidden
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-2xl ring-2',
            locked
              ? 'bg-muted text-muted-foreground ring-border grayscale'
              : cn('bg-accent', rarityRing[rarity]),
          )}
        >
          {locked ? (
            <LockIcon className="h-5 w-5" />
          ) : (
            (icon ?? <TrophyIcon className={cn('h-6 w-6', rarityText[rarity])} />)
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <p
              id={titleId}
              className={cn(
                'min-w-0 flex-1 font-semibold leading-tight',
                locked ? 'text-muted-foreground' : 'text-card-foreground',
              )}
            >
              {title}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              <span aria-hidden className={cn('h-2 w-2 rounded-full', rarityDot[rarity])} />
              {RARITY_LABEL[rarity]}
            </span>
          </div>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
          {locked ? (
            progress ? (
              <div className="mt-1 flex items-center gap-2">
                <ProgressBar
                  value={progress.current}
                  max={progress.target}
                  size="sm"
                  tone="primary"
                  label={`${title} progress`}
                  valueText={`${progress.current} of ${progress.target}`}
                />
                <span
                  className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground"
                  aria-hidden
                >
                  {progress.current}/{progress.target}
                </span>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">{lockedLabel}</p>
            )
          ) : (
            <p className="text-xs text-muted-foreground">
              {unlockedLabel} <time dateTime={date.toISOString()}>{formatDate(date, locale)}</time>
            </p>
          )}
        </div>
      </Card>
    );
  },
);
AchievementCard.displayName = 'AchievementCard';
