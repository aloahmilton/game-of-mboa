import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { copyFileSync, mkdirSync } from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

const licenseNoticePlugin = {
  name: 'game-of-mboa-license-notices',
  closeBundle() {
    const dist = path.resolve(__dirname, 'dist');
    mkdirSync(dist, { recursive: true });
    for (const file of ['LICENSE', 'NOTICE', 'THIRD_PARTY_NOTICES.md']) {
      copyFileSync(path.resolve(repoRoot, file), path.resolve(dist, file));
    }
  },
};

export default defineConfig({
  plugins: [react(), licenseNoticePlugin],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@mboa/shared': path.resolve(__dirname, '../../packages/shared/src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'esnext',
  },
});
