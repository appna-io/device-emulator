import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.BASE_URL || '/',
  plugins: [react()],
  build: { outDir: 'demo/dist' },
  server: { host: '127.0.0.1', port: 4777, strictPort: true },
});
