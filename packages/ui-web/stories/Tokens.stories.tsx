import {
  colors,
  cssVar,
  duration,
  easing,
  fontFamily,
  layout,
  radius,
  semanticColorNames,
  shadow,
  space,
  textStyles,
  type SemanticColor,
} from '@fintools-lab/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'fullscreen', a11y: { test: 'off' } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const GROUPS: [string, (n: string) => boolean][] = [
  [
    'Surfaces',
    (n) =>
      /^(background|foreground|card|popover|muted|border|input|ring|primary|secondary|accent|destructive)/.test(
        n,
      ),
  ],
  ['Intent', (n) => /^(success|warning|info|danger)/.test(n)],
  ['Finance', (n) => /^(income|expense|savings|amount|budget)/.test(n)],
  ['Gamification', (n) => /^(xp|level|streak|coin|rarity)/.test(n)],
  ['Charts', (n) => n.startsWith('chart')],
];

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-lg font-semibold">{title}</h2>
    {children}
  </section>
);

const Swatch = ({ name }: { name: SemanticColor }) => (
  <div className="flex items-center gap-3">
    <div
      className="h-10 w-10 shrink-0 rounded-md border border-border"
      style={{ background: cssVar(name) }}
    />
    <div className="min-w-0 text-xs">
      <p className="font-mono font-medium">--{name}</p>
      <p className="font-mono text-muted-foreground">
        {colors.light[name]} · {colors.dark[name]}
      </p>
    </div>
  </div>
);

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Semantic colors from <code>@fintools-lab/tokens</code>. Swatches use the CSS variable, so
        they follow the theme toolbar; the hex values are light · dark. Use them in Tailwind as{' '}
        <code>bg-income</code>, <code>text-xp</code>, <code>bg-income/10</code>.
      </p>
      {GROUPS.map(([title, test]) => (
        <Section key={title} title={title}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {semanticColorNames.filter(test).map((n) => (
              <Swatch key={n} name={n} />
            ))}
          </div>
        </Section>
      ))}
      <Section title="XP gradient">
        <div className="h-4 max-w-md rounded-full bg-xp-gradient" />
      </Section>
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <Section title="Families">
        <p className="font-sans text-2xl">Hanken Grotesk — {fontFamily.sans.join(', ')}</p>
        <p className="font-mono text-2xl tabular-nums">JetBrains Mono — $1,234.56</p>
      </Section>
      <Section title="Text styles">
        {Object.entries(textStyles).map(([name, s]) => (
          <div key={name} className="flex items-baseline gap-4">
            <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">{name}</span>
            <span
              style={{
                fontFamily: s.fontFamily.join(', '),
                fontWeight: s.fontWeight,
                fontSize: s.fontSize,
                lineHeight: s.lineHeight,
                letterSpacing: `${s.letterSpacing}em`,
              }}
            >
              {name.startsWith('money') ? '$12,480.00' : 'Save more, level up'}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {s.fontSize}px / {s.lineHeight} / {s.fontWeight}
            </span>
          </div>
        ))}
      </Section>
    </div>
  ),
};

export const SpacingRadiusElevation: Story = {
  name: 'Spacing, radius & elevation',
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <Section title="Space (4pt)">
        {Object.entries(space).map(([k, px]) => (
          <div key={k} className="flex items-center gap-3 text-xs">
            <span className="w-10 font-mono text-muted-foreground">{k}</span>
            <div className="h-3 rounded-sm bg-primary" style={{ width: px }} />
            <span className="font-mono">{px}px</span>
          </div>
        ))}
      </Section>
      <Section title="Layout">
        <ul className="font-mono text-xs">
          {Object.entries(layout).map(([k, px]) => (
            <li key={k}>
              --layout-{k}: {px}px
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Radius">
        <div className="flex flex-wrap gap-4">
          {Object.entries(radius).map(([k, px]) => (
            <div key={k} className="flex flex-col items-center gap-1 text-xs">
              <div
                className="h-14 w-14 border-2 border-primary bg-muted"
                style={{ borderRadius: px }}
              />
              <span className="font-mono">{k}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Elevation">
        <div className="flex flex-wrap gap-6">
          {Object.keys(shadow).map((k) => (
            <div
              key={k}
              className="flex h-20 w-28 items-center justify-center rounded-lg bg-card text-xs"
              style={{ boxShadow: `var(--shadow-${k})` }}
            >
              shadow-{k}
            </div>
          ))}
        </div>
      </Section>
      <Section title="Motion">
        <ul className="font-mono text-xs">
          {Object.entries(duration).map(([k, ms]) => (
            <li key={k}>
              duration-{k}: {ms}ms
            </li>
          ))}
          {Object.entries(easing).map(([k, b]) => (
            <li key={k}>
              ease-{k}: cubic-bezier({b.join(', ')})
            </li>
          ))}
        </ul>
      </Section>
    </div>
  ),
};
