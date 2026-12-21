import Svg, { Circle, Path, Rect } from 'react-native-svg';

interface IconProps {
  size: number;
  color: string;
}

const hidden = {
  accessible: false,
  importantForAccessibility: 'no-hide-descendants' as const,
  accessibilityElementsHidden: true,
};

export const SparklesIcon = ({ size, color }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" {...hidden}>
    <Path
      fill={color}
      d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.95 2.55L22.5 16.5l-2.55.95L19 20l-.95-2.55L15.5 16.5l2.55-.95L19 13z"
    />
  </Svg>
);

export const FlameIcon = ({ size, color, lit = true }: IconProps & { lit?: boolean }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" {...hidden}>
    <Path
      d="M12 2c1 3 5.5 5.5 5.5 11.5a5.5 5.5 0 0 1-11 0c0-2.7 1.3-4.6 2.7-5.8.3 2 1.3 3.2 2.6 3.7C11.4 7.8 11 5 12 2z"
      fill={lit ? color : 'none'}
      stroke={color}
      strokeWidth={lit ? 0 : 2}
      strokeDasharray={lit ? undefined : '3 2'}
      strokeLinejoin="round"
    />
  </Svg>
);

export const CoinIcon = ({ size, color, ink }: IconProps & { ink: string }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" {...hidden}>
    <Circle cx={12} cy={12} r={10} fill={color} />
    <Circle cx={12} cy={12} r={7} fill="none" stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} />
    <Path
      d="M12 8v8M9.5 10.5h4a1.5 1.5 0 0 1 0 3h-3"
      stroke={ink}
      strokeOpacity={0.7}
      strokeWidth={1.5}
      fill="none"
      strokeLinecap="round"
    />
  </Svg>
);

export const LockIcon = ({ size, color }: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    {...hidden}
  >
    <Rect x={5} y={11} width={14} height={10} rx={2} />
    <Path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Svg>
);

export const TrophyIcon = ({ size, color }: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...hidden}
  >
    <Path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
  </Svg>
);
