import {
  formatDate,
  RARITY_LABEL,
  toDate,
  type AchievementCardContract,
  type Rarity,
} from '@fintools-lab/ui-contracts';
import type { ThemeColors } from '@fintools-lab/tokens/native';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Card } from './Card';
import { LockIcon, TrophyIcon } from './icons';
import { ProgressBar } from './ProgressBar';

export interface AchievementCardProps
  extends AchievementCardContract, Omit<ViewProps, keyof AchievementCardContract | 'children'> {
  lockedLabel?: string;
  unlockedLabel?: string;
}

const rarityColor = (c: ThemeColors, r: Rarity) =>
  ({
    common: c.rarityCommon,
    rare: c.rarityRare,
    epic: c.rarityEpic,
    legendary: c.rarityLegendary,
  })[r];

/** One achievement, read by screen readers as a single summary. */
export const AchievementCard = ({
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
  style,
  ...rest
}: AchievementCardProps) => {
  const { colors, text, radius } = useTheme();
  const date = toDate(unlockedAt);
  const locked = !date;
  const status = locked
    ? progress
      ? `${lockedLabel}, ${progress.current} of ${progress.target}`
      : lockedLabel
    : `${unlockedLabel} ${formatDate(date, locale)}`;
  const tint = rarityColor(colors, rarity);
  return (
    <Card
      padding="md"
      accessible
      accessibilityLabel={[title, RARITY_LABEL[rarity], description, status]
        .filter(Boolean)
        .join('. ')}
      testID={`achievement-${code}`}
      style={[styles.card, style]}
      {...rest}
    >
      <View
        style={[
          styles.icon,
          {
            borderRadius: radius.lg,
            backgroundColor: locked ? colors.muted : colors.accent,
            borderColor: locked ? colors.border : tint,
          },
        ]}
      >
        {locked ? (
          <LockIcon size={20} color={colors.mutedForeground} />
        ) : typeof icon === 'string' ? (
          <Text style={styles.emoji}>{icon}</Text>
        ) : (
          (icon ?? (
            <TrophyIcon size={24} color={rarity === 'legendary' ? colors.foreground : tint} />
          ))
        )}
      </View>
      <View style={styles.body}>
        <View style={styles.header}>
          <Text
            style={[
              text.bodyStrong,
              styles.title,
              { color: locked ? colors.mutedForeground : colors.cardForeground },
            ]}
          >
            {title}
          </Text>
          <View style={styles.rarity}>
            <View style={[styles.dot, { backgroundColor: tint }]} />
            <Text style={[text.caption, { color: colors.mutedForeground }]}>
              {RARITY_LABEL[rarity].toUpperCase()}
            </Text>
          </View>
        </View>
        {description ? (
          <Text style={[text.label, { color: colors.mutedForeground }]}>{description}</Text>
        ) : null}
        {locked && progress ? (
          <ProgressBar
            value={progress.current}
            max={progress.target}
            size="sm"
            label={`${title} progress`}
            valueText={`${progress.current} of ${progress.target}`}
          />
        ) : (
          <Text style={[text.caption, { color: colors.mutedForeground }]}>{status}</Text>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  emoji: { fontSize: 24 },
  body: { flex: 1, gap: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  title: { flexShrink: 1 },
  rarity: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
