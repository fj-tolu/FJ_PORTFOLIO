import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Prevent raw archive files (like public/assets/image.zip) from bloating dist/
const excludeArchivesFromDist = () => ({
  name: 'exclude-archives-from-dist',
  closeBundle() {
    const distAssetsDir = path.resolve(__dirname, 'dist/assets');
    if (!fs.existsSync(distAssetsDir)) return;
    for (const entry of fs.readdirSync(distAssetsDir)) {
      if (entry.toLowerCase().endsWith('.zip')) {
        fs.rmSync(path.join(distAssetsDir, entry), { force: true });
      }
    }
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), excludeArchivesFromDist()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
