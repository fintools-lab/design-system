import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  target: 'es2019',
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@fintools-lab/ui-contracts',
    '@fintools-lab/tokens',
  ],
});
