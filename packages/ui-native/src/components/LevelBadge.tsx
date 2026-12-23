import type { LevelBadgeContract, Size } from '@fintools-lab/ui-contracts';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { FlameIcon, SparklesIcon } from './icons';

export interface LevelBadgeProps
  extends LevelBadgeContract, Omit<ViewProps, keyof LevelBadgeContract | 'children'> {}

const sizes: Record<Size, { px: number; py: number; font: number; icon: number }> = {
  sm: { px: 8, py: 2, font: 11, icon: 11 },
  md: { px: 10, py: 4, font: 12, icon: 13 },
  lg: { px: 12, py: 6, font: 14, icon: 15 },
};

export const LevelBadge = ({
  level,
  tone = 'level',
  size = 'md',
  prefix = 'Lv.',
  showIcon = true,
  accessibilityLabel,
  style,
  ...rest
}: LevelBadgeProps) => {
  const { colors, fonts } = useTheme();
  // Same rule as web: streak orange fails AA under white text, so it's subtle bg + foreground text.
  const t = {
    level: { bg: colors.level, fg: colors.levelForeground, icon: colors.levelForeground },
    xp: { bg: colors.xp, fg: colors.xpForeground, icon: colors.xpForeground },
    streak: { bg: colors.streakSubtle, fg: colors.foreground, icon: colors.streak },
  }[tone];
  const s = sizes[size];
  const Icon = tone === 'streak' ? FlameIcon : SparklesIcon;
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? `Level ${level}`}
      style={[
        styles.pill,
        { backgroundColor: t.bg, paddingHorizontal: s.px, paddingVertical: s.py },
        style,
      ]}
      {...rest}
    >
      {showIcon ? <Icon size={s.icon} color={t.icon} /> : null}
      <Text style={{ color: t.fg, fontFamily: fonts.semibold, fontSize: s.font }}>
        {prefix} {level}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    borderRadius: 9999,
  },
});
