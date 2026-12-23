import {
  coinLabel,
  formatNumber,
  type CoinAmountContract,
  type Size,
} from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { CoinIcon } from './icons';

export interface CoinAmountProps
  extends
    CoinAmountContract,
    Omit<HTMLAttributes<HTMLSpanElement>, keyof CoinAmountContract | 'children'> {}

const sizes: Record<Size, string> = {
  sm: 'text-xs gap-1',
  md: 'text-sm gap-1.5',
  lg: 'text-money-sm gap-2',
};

export const CoinAmount = forwardRef<HTMLSpanElement, CoinAmountProps>(
  (
    {
      amount,
      size = 'md',
      signed = false,
      showIcon = true,
      compact = false,
      locale,
      unit,
      accessibilityLabel,
      className,
      ...rest
    },
    ref,
  ) => {
    const text = formatNumber(amount, { locale, compact, signed });
    const label =
      accessibilityLabel ?? `${signed && amount > 0 ? '+' : ''}${coinLabel(amount, unit, locale)}`;
    return (
      <span
        ref={ref}
        role="img"
        aria-label={label}
        className={cn(
          'inline-flex items-center font-mono font-semibold tabular-nums text-foreground',
          sizes[size],
          className,
        )}
        {...rest}
      >
        {showIcon ? <CoinIcon className="h-[1.25em] w-[1.25em] shrink-0" /> : null}
        <span aria-hidden>{text}</span>
      </span>
    );
  },
);
CoinAmount.displayName = 'CoinAmount';
