import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:4777', viewport: { width: 1440, height: 900 } },
  projects: ['chromium', 'firefox', 'webkit'].map((name) => ({ name, use: { browserName: name } })),
  webServer: { command: 'npm run dev', url: 'http://localhost:4777', reuseExistingServer: true },
});
