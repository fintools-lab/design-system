import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  AchievementCard,
  Button,
  Card,
  CoinAmount,
  LevelBadge,
  ProgressBar,
  StreakFlame,
  XpBar,
} from '../src';
import { axeViolations } from './axe';

describe('Button', () => {
  it('fires onPress and onClick', async () => {
    const onPress = vi.fn();
    const onClick = vi.fn();
    render(
      <Button onPress={onPress} onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledOnce();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is disabled and busy while loading', async () => {
    const onPress = vi.fn();
    render(
      <Button loading onPress={onPress}>
        Save
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(btn);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('defaults to type=button and supports icon-only labels', () => {
    render(<Button accessibilityLabel="Close">×</Button>);
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('type', 'button');
  });

  it('applies variant classes', () => {
    render(<Button variant="destructive">Delete</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-destructive', 'text-destructive-foreground');
  });
});

describe('Card', () => {
  it('renders children with surface tokens', () => {
    render(<Card elevated>Hi</Card>);
    expect(screen.getByText('Hi')).toHaveClass('bg-card', 'shadow-xs', 'p-card');
  });
});

describe('ProgressBar', () => {
  it('exposes progressbar semantics and clamps the width', () => {
    render(<ProgressBar label="Food budget" value={150} max={100} tone="danger" />);
    const bar = screen.getByRole('progressbar', { name: 'Food budget' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
    expect(bar).toHaveAttribute('aria-valuetext', '100%');
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({ width: '100%' });
    expect(screen.getByTestId('progress-indicator')).toHaveClass('bg-danger');
  });

  it('handles a zero max', () => {
    render(<ProgressBar label="Empty" value={3} max={0} />);
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({ width: '0%' });
  });
});

describe('XpBar', () => {
  it('announces level progress', () => {
    render(<XpBar current={120} max={400} level={4} />);
    const bar = screen.getByRole('progressbar', { name: 'Level 4 progress' });
    expect(bar).toHaveAttribute('aria-valuetext', 'Level 4: 120 of 400 XP');
    expect(screen.getByText('120 / 400 XP')).toBeInTheDocument();
    expect(screen.getByTestId('progress-indicator')).toHaveStyle({ width: '30%' });
  });
});

describe('LevelBadge', () => {
  it('has an accessible name', () => {
    render(<LevelBadge level={7} />);
    expect(screen.getByRole('img', { name: 'Level 7' })).toHaveTextContent('Lv. 7');
  });
});

describe('StreakFlame', () => {
  it('describes the streak, including risk', () => {
    const { rerender } = render(<StreakFlame days={12} />);
    expect(screen.getByRole('img', { name: '12-day streak' })).toHaveTextContent('12 days');
    rerender(<StreakFlame days={1} atRisk />);
    expect(screen.getByRole('img', { name: /1-day streak, at risk/ })).toHaveTextContent('1 day');
  });
});

describe('CoinAmount', () => {
  it('formats and labels amounts', () => {
    render(<CoinAmount amount={12500} compact signed locale="en-US" />);
    expect(screen.getByRole('img', { name: '+12,500 coins' })).toHaveTextContent('+12.5K');
  });
});

describe('AchievementCard', () => {
  it('shows a locked achievement with progress', () => {
    render(
      <AchievementCard
        code="SAVER_10"
        title="Saver"
        description="Save 10 times"
        rarity="rare"
        progress={{ current: 3, target: 10 }}
      />,
    );
    const card = screen.getByRole('article', { name: 'Saver' });
    expect(card).toHaveAttribute('data-locked', 'true');
    expect(screen.getByRole('progressbar', { name: 'Saver progress' })).toHaveAttribute(
      'aria-valuetext',
      '3 of 10',
    );
    expect(screen.getByText('Rare')).toBeInTheDocument();
  });

  it('shows the unlock date', () => {
    render(
      <AchievementCard
        code="FIRST"
        title="First budget"
        rarity="legendary"
        unlockedAt="2026-03-03T12:00:00Z"
        locale="en-US"
      />,
    );
    expect(screen.getByRole('article', { name: 'First budget' })).not.toHaveAttribute(
      'data-locked',
    );
    expect(screen.getByText('Mar 3, 2026')).toHaveAttribute('datetime', '2026-03-03T12:00:00.000Z');
  });
});

describe('accessibility (axe)', () => {
  it('has no violations across components', async () => {
    const { container } = render(
      <main>
        <Button>Save</Button>
        <Button accessibilityLabel="Close">×</Button>
        <Card>Content</Card>
        <ProgressBar label="Budget" value={40} />
        <XpBar current={10} max={100} level={2} />
        <LevelBadge level={3} tone="streak" />
        <StreakFlame days={4} atRisk />
        <CoinAmount amount={50} />
        <AchievementCard code="A" title="Locked one" progress={{ current: 1, target: 2 }} />
        <AchievementCard code="B" title="Unlocked one" unlockedAt="2026-01-01" rarity="epic" />
      </main>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
