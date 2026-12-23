import { toPercent, type ProgressBarContract, type Size } from '@fintools-lab/ui-contracts';
import { useId } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../theme/ThemeProvider';
import { toneColor } from '../theme/tones';

export interface ProgressBarProps
  extends ProgressBarContract, Omit<ViewProps, keyof ProgressBarContract | 'children'> {
  /** Paint the fill with a horizontal gradient instead of the tone color. */
  gradient?: [from: string, to: string];
}

const heights: Record<Size, number> = { sm: 6, md: 10, lg: 16 };

export const ProgressBar = ({
  value,
  max = 100,
  tone = 'primary',
  size = 'md',
  label,
  valueText,
  gradient,
  style,
  ...rest
}: ProgressBarProps) => {
  const { colors } = useTheme();
  const gradientId = `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const percent = toPercent(value, max);
  const h = heights[size];
  const safeMax = max > 0 ? max : 100;
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{
        min: 0,
        max: safeMax,
        now: Math.min(Math.max(value, 0), safeMax),
        text: valueText ?? `${Math.round(percent)}%`,
      }}
      style={[
        styles.track,
        { height: h, borderRadius: h / 2, backgroundColor: colors.muted },
        style,
      ]}
      {...rest}
    >
      <View
        testID="progress-indicator"
        style={[
          styles.fill,
          {
            width: `${percent}%`,
            borderRadius: h / 2,
            backgroundColor: gradient ? undefined : toneColor(colors, tone),
          },
        ]}
      >
        {gradient ? (
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={gradient[0]} />
                <Stop offset="1" stopColor={gradient[1]} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
          </Svg>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: { width: '100%', overflow: 'hidden' },
  fill: { height: '100%', overflow: 'hidden' },
});
