import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { AchievementCard } from '../src';

const meta = {
  title: 'Gamification/AchievementCard',
  component: AchievementCard,
  args: {
    code: 'FIRST_BUDGET',
    title: 'First budget',
    description: 'Create your first monthly budget.',
    rarity: 'common',
    unlockedAt: '2026-03-03T12:00:00Z',
  },
  argTypes: {
    rarity: { control: 'inline-radio', options: ['common', 'rare', 'epic', 'legendary'] },
  },
} satisfies Meta<typeof AchievementCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const narrow: Decorator[] = [
  (Story) => (
    <div className="max-w-md">
      <Story />
    </div>
  ),
];

export const Unlocked: Story = { decorators: narrow };
export const LockedWithProgress: Story = {
  decorators: narrow,
  args: {
    code: 'SAVER_10',
    title: 'Steady saver',
    description: 'Log savings 10 times.',
    unlockedAt: undefined,
    progress: { current: 3, target: 10 },
    rarity: 'rare',
  },
};
export const Locked: Story = {
  decorators: narrow,
  args: { unlockedAt: undefined, rarity: 'epic', title: 'Debt free' },
};
export const WithEmoji: Story = {
  decorators: narrow,
  args: { icon: '🐷', rarity: 'legendary', title: 'Piggy bank' },
};
export const Grid: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
      {(['common', 'rare', 'epic', 'legendary'] as const).map((rarity, i) => (
        <AchievementCard
          key={rarity}
          code={rarity}
          title={`${rarity[0]!.toUpperCase()}${rarity.slice(1)} achievement`}
          description="Sample description"
          rarity={rarity}
          unlockedAt={i % 2 ? undefined : '2026-02-01'}
          progress={i % 2 ? { current: i, target: 5 } : undefined}
        />
      ))}
    </div>
  ),
};
