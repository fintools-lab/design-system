import type { Meta, StoryObj } from '@storybook/react-vite';
import { StreakFlame } from '../src';

const meta = {
  title: 'Gamification/StreakFlame',
  component: StreakFlame,
  args: { days: 12, atRisk: false, size: 'md', showCount: true },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof StreakFlame>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {};
export const AtRisk: Story = { args: { atRisk: true } };
export const OneDay: Story = { args: { days: 1 } };
export const Spanish: Story = {
  args: { unit: ['día', 'días'], accessibilityLabel: 'Racha de 12 días' },
};
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-6">
      {(['sm', 'md', 'lg'] as const).map((s) => (
        <StreakFlame key={s} {...args} size={s} />
      ))}
    </div>
  ),
};
