import { defineConfig } from '@playwright/test'

// CHROME_PATH را در صورت نیاز به مسیر Chrome/Chromium محلی تنظیم کنید؛ در غیر این صورت مرورگر Playwright استفاده می‌شود.
const executablePath = process.env.CHROME_PATH

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  reporter: [['list'], ['json', { outputFile: 'test-results/report.json' }]],
  timeout: 45_000,
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: executablePath ? { executablePath, args: ['--no-sandbox'] } : {},
  },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120_000,
  },
})
