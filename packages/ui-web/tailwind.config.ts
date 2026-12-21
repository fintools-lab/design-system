import { fintoolsPreset } from '@fintools/tailwind-preset';
import type { Config } from 'tailwindcss';

// Used by Storybook only. Apps add `node_modules/@fintools/ui-web/dist/**/*.js` to their own content.
export default {
  presets: [fintoolsPreset],
  content: ['./src/**/*.{ts,tsx}', './stories/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx}'],
} satisfies Config;
