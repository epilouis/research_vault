import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  build: {
    outDir: resolve(__dirname, '../../assets/react-researches'),
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/research-library.jsx'),
      name: 'ResearchVaultLibrary',
      formats: ['es'],
      fileName: () => 'research-library.js',
      cssFileName: 'research-library'
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) return 'research-library.css';
          return '[name][extname]';
        }
      }
    }
  }
});
