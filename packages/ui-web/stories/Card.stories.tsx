import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CoinAmount, XpBar } from '../src';

const meta = {
  title: 'Primitives/Card',
  component: Card,
  args: { variant: 'default', padding: 'lg', elevated: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'muted', 'outline'] },
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <p className="text-sm text-muted-foreground">Balance</p>
      <p className="font-mono text-money-md tabular-nums">$12,480.00</p>
    </Card>
  ),
};
export const Elevated: Story = { ...Default, args: { elevated: true } };
export const Muted: Story = { ...Default, args: { variant: 'muted' } };
export const ProfileSummary: Story = {
  render: (args) => (
    <Card {...args} className="flex max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Your progress</p>
        <CoinAmount amount={1250} />
      </div>
      <XpBar current={120} max={400} level={4} />
    </Card>
  ),
};
