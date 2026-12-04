import { defineConfig, devices } from '@playwright/test';

const fixtures = process.env.PHOXEL_VALIDATION_FIXTURES === '1';
const port = fixtures ? 4323 : 4322;

export default defineConfig({
  testDir: './tests',
  testMatch: fixtures ? ['fixtures.spec.ts', 'authoring-fixtures.spec.ts'] : ['foundation.spec.ts', 'authoring.spec.ts'],
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: `.cache/validation/${fixtures ? 'fixtures' : 'foundation'}.json` }]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `"${process.execPath}" scripts/astro.mjs preview --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}${process.env.PHOXEL_PRODUCTION === '1' ? '/phoxel-wiki/' : '/'}`,
    reuseExistingServer: false,
    env: { ASTRO_TELEMETRY_DISABLED: '1' },
    timeout: 30_000,
  },
});
