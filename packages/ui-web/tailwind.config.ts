import { fintoolsPreset } from '@fintools-lab/tailwind-preset';
import type { Config } from 'tailwindcss';

// Used by Storybook only. Apps add `node_modules/@fintools-lab/ui-web/dist/**/*.js` to their own content.
export default {
  presets: [fintoolsPreset],
  content: ['./src/**/*.{ts,tsx}', './stories/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx}'],
} satisfies Config;
