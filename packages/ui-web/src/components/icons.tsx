import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps): IconProps => ({
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export const SparklesIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor">
    <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.95 2.55L22.5 16.5l-2.55.95L19 20l-.95-2.55L15.5 16.5l2.55-.95L19 13z" />
  </svg>
);

export const FlameIcon = ({ lit = true, ...props }: IconProps & { lit?: boolean }) => (
  <svg
    {...base(props)}
    fill={lit ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={lit ? 0 : 2}
    strokeLinejoin="round"
    strokeDasharray={lit ? undefined : '3 2'}
  >
    <path d="M12 2c1 3 5.5 5.5 5.5 11.5a5.5 5.5 0 0 1-11 0c0-2.7 1.3-4.6 2.7-5.8.3 2 1.3 3.2 2.6 3.7C11.4 7.8 11 5 12 2z" />
  </svg>
);

export const CoinIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="10" fill="hsl(var(--coin))" />
    <circle
      cx="12"
      cy="12"
      r="7"
      fill="none"
      stroke="hsl(var(--coin-foreground) / 0.35)"
      strokeWidth="1.5"
    />
    <path
      d="M12 8v8M9.5 10.5h4a1.5 1.5 0 0 1 0 3h-3"
      stroke="hsl(var(--coin-foreground) / 0.7)"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const LockIcon = (props: IconProps) => (
  <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const TrophyIcon = (props: IconProps) => (
  <svg
    {...base(props)}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
  </svg>
);

export const Spinner = (props: IconProps) => (
  <svg
    {...base(props)}
    className={['animate-spin motion-reduce:animate-none', props.className]
      .filter(Boolean)
      .join(' ')}
    fill="none"
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
