import type { ThemeColors } from '@fintools/tokens/native';
import type { Tone } from '@fintools/ui-contracts';

export const toneColor = (colors: ThemeColors, tone: Tone): string => colors[tone];
