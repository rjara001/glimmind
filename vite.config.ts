/// <reference types="vitest" />
import path from 'path';
import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const projectId = process.env.VITE_FIREBASE_PROJECT_ID || env.VITE_FIREBASE_PROJECT_ID || 'fladycard-22a3e';
    const useEmulators = (process.env.VITE_USE_EMULATORS || env.VITE_USE_EMULATORS) === 'true';
    return {
      root: 'src',
      envDir: '..',
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/functions/': {
            target: `http://localhost:5201/${projectId}/us-central1`,
            changeOrigin: true,
            rewrite: (p) => p.replace(/^\/functions\//, '/')
          },
          '/api/': {
            target: useEmulators
              ? `http://localhost:5201/${projectId}/us-central1`
              : `https://us-central1-${projectId}.cloudfunctions.net`,
            changeOrigin: true,
            rewrite: (p) => p.replace(/^\/api\//, '/')
          }
        }
      },
      plugins: [react()],
      css: {
        postcss: {
          plugins: [tailwindcss(), autoprefixer()],
        },
      },
      build: {
        outDir: path.resolve(__dirname, 'dist'),
        // outDir sits outside root ('src'), so Vite skips emptying by default
        // and every build would stack new hashed bundles on top of old ones.
        emptyOutDir: true,
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, 'src'),
        }
      },
      test: {
        root: '.',
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./src/vitest.setup.ts'],
        include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'tests/**/*.test.ts', 'tests/**/*.test.tsx'],
      }
    };
  });