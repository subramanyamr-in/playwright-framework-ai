import { defineConfig, devices } from '@playwright/test';
import { config } from '@config';

export default defineConfig({
  testDir: './tests',
  outputDir: './reports/test-results',

  fullyParallel: true,
  forbidOnly: config.isCI,
  retries: config.retries,
  ...(config.workers !== undefined && { workers: config.workers }),

  timeout: config.timeouts.test,
  expect: { timeout: config.timeouts.expect },

  reporter: config.isCI
    ? [
        ['github'],
        ['html', { outputFolder: 'reports/html', open: 'never' }],
        ['junit', { outputFile: 'reports/junit/results.xml' }],
      ]
    : [['list'], ['html', { outputFolder: 'reports/html', open: 'never' }]],

  use: {
    baseURL: config.baseUrl,
    headless: config.headless,
    actionTimeout: config.timeouts.action,
    navigationTimeout: config.timeouts.navigation,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: false,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
});
