import { defineConfig } from 'vite';

export default defineConfig({
  build: { rollupOptions: { input: ['index.html', 'abhinava-2k26.html'] } },
  esbuild: { jsx: 'automatic' },
});
