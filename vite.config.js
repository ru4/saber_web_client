import vue from '@vitejs/plugin-vue';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [vue(),],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    test: {
        globals: true,
        environment: 'jsdom', // This simulates the browser (window, document, etc.)
    },
    server: {
        port: 5173, // Standard Vite port
        strictPort: true, // Recommended for Tauri
    },
    build: {
        // This removes console.logs from the final Tauri .exe/.app
        minify: 'esbuild',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
        },
        chunkSizeWarningLimit: 600,

        rolldownOptions: {
            output: {
                // Manual Chunking: Put heavy libraries in their own file
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        // Put Chart.js in its own chunk because it's the biggest
                        if (id.includes('chart.js') || id.includes('chartjs-plugin-datalabels')) {
                            return 'vendor-charts';
                        }
                        // Put Vue and other core stuff in another
                        return 'vendor-core';
                    }
                },
            },
        },
    },
});