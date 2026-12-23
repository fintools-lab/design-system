import type { CardContract } from '@fintools-lab/ui-contracts';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';

export interface CardProps
  extends CardContract, Omit<HTMLAttributes<HTMLDivElement>, keyof CardContract> {}

const variants = {
  default: 'bg-card text-card-foreground border border-border',
  muted: 'bg-muted text-foreground',
  outline: 'border border-border text-foreground',
};
const paddings = { none: '', sm: 'p-3', md: 'p-4', lg: 'p-card' };

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', padding = 'lg', elevated = false, className, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-xl',
        variants[variant],
        paddings[padding],
        elevated && 'shadow-xs',
        className,
      )}
      {...rest}
    />
  ),
);
Card.displayName = 'Card';
