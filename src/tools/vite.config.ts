import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { apiPlugin } from '../infrastructure/server/api.ts';
import { pwaPlugin } from './pwa.ts';

const root = resolve(import.meta.dirname, '../..');

/** The page is ready to publish as it is, so it loads the build. In development it loads the sources instead. */
function sourcesInDevelopment(): Plugin {
  return {
    name: 'text-ipa-sources',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, context) =>
        context.server
          ? html
              .replace(/\s*<link rel="stylesheet" href="src\/dist\/app\.css" \/>/, '')
              .replace('<script defer src="src/dist/app.js"></script>', '<script type="module" src="/src/app/main.ts"></script>')
          : html,
    },
  };
}
export default defineConfig(({ command, isPreview }) => ({
  root,
  base: './',
  publicDir: false,
  plugins: [sourcesInDevelopment(), apiPlugin(root), pwaPlugin(root)],
  server: { host: '127.0.0.1', port: 8767, strictPort: true },
  preview: { host: '127.0.0.1', port: 8767, strictPort: true },
  build:
    command === 'build' && !isPreview
      ? {
          target: 'es2022',
          outDir: 'src/dist',
          cssCodeSplit: false,
          rollupOptions: { input: resolve(root, 'src/app/main.ts'), output: { format: 'iife', entryFileNames: 'app.js', assetFileNames: 'app[extname]' } },
        }
      : { outDir: '.' },
}));
