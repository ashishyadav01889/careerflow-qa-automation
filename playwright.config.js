const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',
  fullyParallel: false,
  workers: 1,

  retries: process.env.CI ? 1 : 0,

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: 'https://app.careerflow.ai',
    screenshot: 'only-on-failure',
    video:      'retain-on-failure',
    trace:      'on-first-retry',

    actionTimeout:     15_000,
    navigationTimeout: 20_000,
  },

  projects: [
    {
      name: 'Chromium',
      use:  { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Firefox',
      use:  { ...devices['Desktop Firefox'] },
    },
  ],
});
