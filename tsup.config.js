import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.js'],
  format: ['esm', 'cjs'],
  target: 'es2022',
  clean: true,
  injectStyle: true,
  external: ['react', 'react-dom'],
  banner: { js: "'use client';" },
  esbuildOptions: (options) => {
    options.jsx = 'automatic';
  },
  onSuccess: () => copyFile('src/index.d.ts', 'dist/index.d.ts'),
});
