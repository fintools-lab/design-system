import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from '../src';

const tones = [
  'primary',
  'success',
  'warning',
  'danger',
  'info',
  'income',
  'expense',
  'savings',
  'xp',
  'level',
  'streak',
  'coin',
] as const;

const meta = {
  title: 'Primitives/ProgressBar',
  component: ProgressBar,
  args: { label: 'Food budget', value: 62, max: 100, tone: 'primary', size: 'md' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 150 } },
    tone: { control: 'select', options: tones },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Overspent: Story = { args: { value: 130, tone: 'danger', valueText: '$520 of $400' } };
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {tones.map((t) => (
        <div key={t} className="flex items-center gap-3">
          <span className="w-16 text-xs text-muted-foreground">{t}</span>
          <ProgressBar {...args} tone={t} label={`${t} sample`} />
        </div>
      ))}
    </div>
  ),
};
