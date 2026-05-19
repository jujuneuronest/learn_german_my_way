import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',       // allow access from your phone
    https: {
      key: fs.readFileSync('./192.168.68.123+3-key.pem'),
      cert: fs.readFileSync('./192.168.68.123+3.pem'),
    },
    warmup: {
      clientFiles: [
        './src/main.tsx',
        './src/App.tsx',
        './src/data/index.ts',
      ],
    },
  },
  preview: {
    host: '0.0.0.0',
    https: {
      key: fs.readFileSync('./192.168.68.123+3-key.pem'),
      cert: fs.readFileSync('./192.168.68.123+3.pem'),
    },
    port: 4173,
  },
  // Pre‑build these heavy dependencies so they are served instantly
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      'react/jsx-dev-runtime',
    ],
  },
});