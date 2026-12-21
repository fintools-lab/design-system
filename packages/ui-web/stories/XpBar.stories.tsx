import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, XpBar } from '../src';

const meta = {
  title: 'Gamification/XpBar',
  component: XpBar,
  args: { current: 120, max: 400, level: 4, size: 'md', showLabels: true },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof XpBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AlmostThere: Story = { args: { current: 390 } };
export const NoLabels: Story = { args: { showLabels: false } };
export const Spanish: Story = {
  args: { levelPrefix: 'Nv.', accessibilityLabel: 'Progreso del nivel 4' },
};
export const GainAnimation: Story = {
  render: (args) => {
    const [xp, setXp] = useState(args.current);
    return (
      <div className="flex flex-col gap-3">
        <XpBar {...args} current={xp} />
        <Button
          size="sm"
          variant="secondary"
          onPress={() => setXp((x) => Math.min(args.max, x + 40))}
        >
          +40 XP
        </Button>
      </div>
    );
  },
};
