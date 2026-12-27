import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative assets support both username.github.io/repository/ and a root domain.
  base: './',
  server: { host: '0.0.0.0', port: 5173 },
});
