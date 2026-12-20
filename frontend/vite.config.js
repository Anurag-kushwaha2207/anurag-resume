import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@images': path.resolve(__dirname, '../images'),
    },
  },
  server: {
    port: 5173,
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, '/');
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('node_modules/three/')) return 'three-core';
          if (id.includes('@react-three')) return 'r3f-vendor';
          if (id.includes('framer-motion') || id.includes('gsap')) return 'motion-vendor';
          if (id.includes('react-dom') || id.includes('node_modules/react/')) return 'react-vendor';
          return undefined;
        },
      },
    },
  },
});
