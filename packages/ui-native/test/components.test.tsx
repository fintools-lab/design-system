import { colors } from '@fintools-lab/tokens/native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import {
  AchievementCard,
  Button,
  Card,
  CoinAmount,
  LevelBadge,
  ProgressBar,
  StreakFlame,
  ThemeProvider,
  XpBar,
} from '../src';
import { Text } from 'react-native';

describe('Button', () => {
  it('calls onPress', async () => {
    const onPress = jest.fn();
    await render(<Button onPress={onPress}>Save</Button>);
    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is disabled and busy while loading', async () => {
    const onPress = jest.fn();
    await render(
      <Button loading onPress={onPress}>
        Save
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toBeDisabled();
    expect(btn).toBeBusy();
    await fireEvent.press(btn);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('meets the touch target with hitSlop when small', async () => {
    await render(
      <Button size="sm" accessibilityLabel="Close">
        ×
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Close' }).props.hitSlop).toEqual({
      top: 4,
      bottom: 4,
    });
  });
});

describe('Card', () => {
  it('uses the theme surface', async () => {
    await render(
      <ThemeProvider dark>
        <Card testID="card">
          <Text>Hi</Text>
        </Card>
      </ThemeProvider>,
    );
    expect(screen.getByTestId('card')).toHaveStyle({ backgroundColor: colors.dark.card });
  });
});

describe('ProgressBar', () => {
  it('exposes progressbar semantics and clamps', async () => {
    await render(<ProgressBar label="Food budget" value={150} tone="danger" />);
    const bar = screen.getByRole('progressbar', { name: 'Food budget' });
    expect(bar).toHaveAccessibilityValue({ min: 0, max: 100, now: 100, text: '100%' });
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({
      width: '100%',
      backgroundColor: colors.light.danger,
    });
  });
});

describe('XpBar', () => {
  it('announces level progress', async () => {
    await render(<XpBar current={120} max={400} level={4} />);
    expect(screen.getByRole('progressbar', { name: 'Level 4 progress' })).toHaveAccessibilityValue({
      text: 'Level 4: 120 of 400 XP',
    });
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({ width: '30%' });
  });
});

describe('LevelBadge', () => {
  it('has an accessible label', async () => {
    await render(<LevelBadge level={7} />);
    expect(screen.getByLabelText('Level 7')).toBeOnTheScreen();
    expect(screen.getByText('Lv. 7')).toBeOnTheScreen();
  });
});

describe('StreakFlame', () => {
  it('describes the streak and its risk', async () => {
    await render(<StreakFlame days={12} atRisk />);
    expect(screen.getByLabelText(/12-day streak, at risk/)).toBeOnTheScreen();
    expect(screen.getByText('12 days')).toBeOnTheScreen();
  });
});

describe('CoinAmount', () => {
  it('formats and labels', async () => {
    await render(<CoinAmount amount={12500} compact signed locale="en-US" />);
    expect(screen.getByLabelText('+12,500 coins')).toBeOnTheScreen();
    expect(screen.getByText('+12.5K')).toBeOnTheScreen();
  });
});

describe('AchievementCard', () => {
  it('summarizes a locked achievement for screen readers', async () => {
    await render(
      <AchievementCard
        code="SAVER"
        title="Saver"
        rarity="rare"
        progress={{ current: 3, target: 10 }}
      />,
    );
    expect(screen.getByLabelText('Saver. Rare. Locked, 3 of 10')).toBeOnTheScreen();
  });

  it('shows the unlock date', async () => {
    await render(
      <AchievementCard
        code="FIRST"
        title="First"
        unlockedAt="2026-03-03T12:00:00Z"
        locale="en-US"
      />,
    );
    expect(screen.getByText('Unlocked Mar 3, 2026')).toBeOnTheScreen();
  });
});
