import {
  coinLabel,
  formatNumber,
  type CoinAmountContract,
  type Size,
} from '@fintools-lab/ui-contracts';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { CoinIcon } from './icons';

export interface CoinAmountProps
  extends CoinAmountContract, Omit<ViewProps, keyof CoinAmountContract | 'children'> {}

const sizes: Record<Size, number> = { sm: 12, md: 14, lg: 18 };

export const CoinAmount = ({
  amount,
  size = 'md',
  signed = false,
  showIcon = true,
  compact = false,
  locale,
  unit,
  accessibilityLabel,
  style,
  ...rest
}: CoinAmountProps) => {
  const { colors, fonts } = useTheme();
  const font = sizes[size];
  const label =
    accessibilityLabel ?? `${signed && amount > 0 ? '+' : ''}${coinLabel(amount, unit, locale)}`;
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={label}
      style={[styles.row, { gap: font / 3 }, style]}
      {...rest}
    >
      {showIcon ? (
        <CoinIcon size={font * 1.25} color={colors.coin} ink={colors.coinForeground} />
      ) : null}
      <Text
        style={{
          fontFamily: fonts.monoBold,
          fontSize: font,
          color: colors.foreground,
          fontVariant: ['tabular-nums'],
        }}
      >
        {formatNumber(amount, { locale, compact, signed })}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
});
