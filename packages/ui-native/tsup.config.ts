import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  target: 'es2019',
  external: [
    'react',
    'react-native',
    'react-native-svg',
    'react/jsx-runtime',
    '@fintools-lab/tokens',
    '@fintools-lab/ui-contracts',
  ],
});
