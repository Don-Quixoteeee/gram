import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./setup/testSetup.js'],
    hookTimeout: 60000,
  },
});
