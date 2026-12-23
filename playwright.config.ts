import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4322';
export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL,
    channel: 'chrome',
    reducedMotion: 'reduce'
  },
  webServer: {
    command: 'node node_modules/astro/bin/astro.mjs preview --ignore-lock --host 127.0.0.1 --port 4322',
    url: baseURL
  }
});
