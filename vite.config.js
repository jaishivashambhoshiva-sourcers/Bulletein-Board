import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for the Team Notice Board single-page app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
