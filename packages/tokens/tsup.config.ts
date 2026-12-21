import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'generated/index.ts', native: 'generated/native.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  clean: false,
  sourcemap: false,
  target: 'es2019',
});
