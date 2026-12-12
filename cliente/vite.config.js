import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const SERVIDOR = 'http://localhost:3001';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': SERVIDOR,
      '/socket.io': { target: SERVIDOR, ws: true },
    },
  },
});
