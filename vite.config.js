import vue from '@vitejs/plugin-vue';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    exclude: ['**/node_modules/**', '**/dist/**', '**/tests/e2e/**'],
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    // 1. Minification is now handled by OXC/Rolldown by default.
    // You no longer need to specify 'esbuild' or 'terser'.

    // 2. To drop console/debugger in Vite 8, use the 'rolldownOptions'.
    // This is the "Option 2" approach that uses the native Rust tools.
    rolldownOptions: {
      transform: {
        // This utilizes OXC's lightning-fast stripping
        drop: ['console', 'debugger'],
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('chart.js') || id.includes('chartjs-plugin-datalabels')) {
              return 'vendor-charts';
            }
            return 'vendor-core';
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
