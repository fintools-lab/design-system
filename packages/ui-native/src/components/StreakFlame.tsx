import {
  plural,
  streakLabel,
  type Size,
  type StreakFlameContract,
} from '@fintools-lab/ui-contracts';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { FlameIcon } from './icons';

export interface StreakFlameProps
  extends StreakFlameContract, Omit<ViewProps, keyof StreakFlameContract | 'children'> {}

const sizes: Record<Size, { icon: number; font: number }> = {
  sm: { icon: 16, font: 12 },
  md: { icon: 24, font: 14 },
  lg: { icon: 40, font: 18 },
};

/** Lit flame for an active streak; dashed grey outline when `atRisk`. */
export const StreakFlame = ({
  days,
  atRisk = false,
  size = 'md',
  showCount = true,
  unit = ['day', 'days'],
  accessibilityLabel,
  style,
  ...rest
}: StreakFlameProps) => {
  const { colors, fonts } = useTheme();
  const s = sizes[size];
  const color = atRisk ? colors.mutedForeground : colors.streak;
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? streakLabel(days, atRisk)}
      style={[styles.row, style]}
      {...rest}
    >
      <FlameIcon size={s.icon} color={color} lit={!atRisk} />
      {showCount ? (
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: s.font,
            color: atRisk ? colors.mutedForeground : colors.foreground,
          }}
        >
          {days} {plural(days, unit)}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
