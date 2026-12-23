import type { ButtonContract, ButtonVariant, Size } from '@fintools-lab/ui-contracts';
import { touchTarget, type ThemeColors } from '@fintools-lab/tokens/native';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export interface ButtonProps
  extends ButtonContract, Omit<PressableProps, keyof ButtonContract | 'children' | 'style'> {
  style?: StyleProp<ViewStyle>;
}

const palette = (c: ThemeColors, v: ButtonVariant) =>
  ({
    primary: { bg: c.primary, fg: c.primaryForeground, border: 'transparent' },
    secondary: { bg: c.secondary, fg: c.secondaryForeground, border: 'transparent' },
    outline: { bg: c.background, fg: c.foreground, border: c.input },
    ghost: { bg: 'transparent', fg: c.foreground, border: 'transparent' },
    destructive: { bg: c.destructive, fg: c.destructiveForeground, border: 'transparent' },
  })[v];

const heights: Record<Size, number> = { sm: 36, md: 44, lg: 52 };

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  accessibilityLabel,
  onPress,
  style,
  ...rest
}: ButtonProps) => {
  const { colors, fonts, radius, spacing } = useTheme();
  const p = palette(colors, variant);
  const inactive = disabled || loading;
  const slop = Math.max(0, (touchTarget - heights[size]) / 2);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      hitSlop={slop ? { top: slop, bottom: slop } : undefined}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: heights[size],
          paddingHorizontal: size === 'lg' ? spacing.xl : spacing.lg,
          backgroundColor: p.bg,
          borderColor: p.border,
          borderRadius: radius.lg,
          opacity: inactive ? 0.5 : pressed ? 0.85 : 1,
        },
        fullWidth && styles.full,
        style,
      ]}
      {...rest}
    >
      {loading ? <ActivityIndicator size="small" color={p.fg} /> : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <Text
          style={{ color: p.fg, fontFamily: fonts.semibold, fontSize: size === 'sm' ? 13 : 15 }}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
  },
  full: { alignSelf: 'stretch' },
});
