import type { CardContract } from '@fintools-lab/ui-contracts';
import { View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export interface CardProps extends CardContract, Omit<ViewProps, keyof CardContract> {}

export const Card = ({
  variant = 'default',
  padding = 'lg',
  elevated = false,
  style,
  ...rest
}: CardProps) => {
  const { colors, radius, spacing, elevation } = useTheme();
  const pad = { none: 0, sm: spacing.md, md: spacing.lg, lg: spacing.card }[padding];
  return (
    <View
      style={[
        {
          borderRadius: radius.xl,
          padding: pad,
          backgroundColor:
            variant === 'default'
              ? colors.card
              : variant === 'muted'
                ? colors.muted
                : 'transparent',
          borderWidth: variant === 'muted' ? 0 : 1,
          borderColor: colors.border,
        },
        elevated && elevation.xs,
        style,
      ]}
      {...rest}
    />
  );
};
