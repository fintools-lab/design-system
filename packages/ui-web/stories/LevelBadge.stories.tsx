import type { Meta, StoryObj } from '@storybook/react-vite';
import { LevelBadge } from '../src';

const meta = {
  title: 'Gamification/LevelBadge',
  component: LevelBadge,
  args: { level: 7, tone: 'level', size: 'md', showIcon: true },
  argTypes: {
    tone: { control: 'inline-radio', options: ['level', 'xp', 'streak'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof LevelBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const All: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['level', 'xp', 'streak'] as const).map((tone) => (
        <div key={tone} className="flex items-center gap-2">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <LevelBadge key={size} level={12} tone={tone} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
