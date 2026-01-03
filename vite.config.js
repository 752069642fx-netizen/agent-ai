import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // This strictly polyfills process.env.API_KEY for the client code
      // We add || '' to ensure it doesn't crash if the variable is missing during build time
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
      // Polyfill NODE_ENV as well just in case
      'process.env.NODE_ENV': JSON.stringify(mode)
    }
  };
});