import type { ThemeColors } from '@fintools-lab/tokens/native';
import type { Tone } from '@fintools-lab/ui-contracts';

export const toneColor = (colors: ThemeColors, tone: Tone): string => colors[tone];
