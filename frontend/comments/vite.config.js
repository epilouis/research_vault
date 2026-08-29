import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  build: {
    outDir: resolve(__dirname, '../../assets/react-comments'),
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/main.jsx'),
      name: 'ResearchVaultComments',
      formats: ['es'],
      fileName: () => 'research-comments.js',
      cssFileName: 'research-comments'
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) return 'research-comments.css';
          return '[name][extname]';
        }
      }
    }
  }
});
