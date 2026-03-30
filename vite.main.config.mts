import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    rollupOptions: {
      // Keep libsql native bindings out of the bundle so Electron can load
      // the correct optional package for the current platform at runtime.
      external: ['@libsql/client', /^@libsql\//, 'libsql'],
    },
  },
});
