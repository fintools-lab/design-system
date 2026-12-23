import { xpLabel, type XpBarContract } from '@fintools-lab/ui-contracts';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { ProgressBar } from './ProgressBar';

export interface XpBarProps
  extends XpBarContract, Omit<ViewProps, keyof XpBarContract | 'children'> {}

/** "Lv. 4 → 5 · 120 / 400 XP" over a mint gradient bar. */
export const XpBar = ({
  current,
  max,
  level,
  showLabels = true,
  size = 'md',
  levelPrefix = 'Lv.',
  unit = 'XP',
  accessibilityLabel,
  style,
  ...rest
}: XpBarProps) => {
  const { colors, text, fonts } = useTheme();
  return (
    <View style={[styles.wrap, style]} {...rest}>
      {showLabels ? (
        <View
          style={styles.row}
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
        >
          <Text style={[text.caption, { color: colors.mutedForeground }]}>
            {levelPrefix} {level} → {level + 1}
          </Text>
          <Text style={[text.caption, { fontFamily: fonts.mono, color: colors.foreground }]}>
            {current} / {max} {unit}
          </Text>
        </View>
      ) : null}
      <ProgressBar
        value={current}
        max={max}
        tone="xp"
        size={size}
        gradient={[colors.xpGradientFrom, colors.xpGradientTo]}
        label={accessibilityLabel ?? `Level ${level} progress`}
        valueText={xpLabel({ current, max, level, unit })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 6, width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});
