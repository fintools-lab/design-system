import type { Meta, StoryObj } from '@storybook/react-vite';
import { CoinAmount } from '../src';

const meta = {
  title: 'Gamification/CoinAmount',
  component: CoinAmount,
  args: { amount: 1250, size: 'md', signed: false, compact: false, showIcon: true },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof CoinAmount>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Reward: Story = { args: { amount: 25, signed: true } };
export const Compact: Story = { args: { amount: 128400, compact: true } };
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-6">
      {(['sm', 'md', 'lg'] as const).map((s) => (
        <CoinAmount key={s} {...args} size={s} />
      ))}
    </div>
  ),
};
