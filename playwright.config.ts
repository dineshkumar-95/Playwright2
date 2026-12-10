import { defineConfig, devices } from '@playwright/test';
import { WorkerFixture } from "./src/fixtures/index"

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

//Using Record
type environmentList = "QA" | "Dev" | "Staging";
const environmentRecord: Record<environmentList, string> = {
  QA: "chrislibhi-test-QA",
  Dev: "chrislibhi-test-Dev",
  Staging: "chrislibhi-test-Staging"
}
//Without type
// const environmentRecord2: Record<string, string> = {
//   'QA': "chrislibhi-test-QA",
//   'Dev': "chrislibhi-test-Dev",
//   'Staging': "chrislibhi-test-Staging"
// }

//Using Enum

enum environmentEnum {
  QA = "chrislibhi-test-QA",
  Dev = "chrislibhi-test-Dev",
  Staging = "chrislibhi-test-Staging"
}


/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<{}, WorkerFixture>({
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 0 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'html-report/', open: 'on-failure' }],
    ['allure-playwright', { outputFolder: 'allure-results/', detail: true, suiteTitle: true }]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    viewport: { width: 1920, height: 1080 },
    headless: true,
    screenshot: 'only-on-failure',
    // actionTimeout: 10000,
    // navigationTimeout:10000,
    testEnv: process.env.TEST_ENV || environmentRecord.QA,
    // testEnv: process.env.TEST_ENV || environmentEnum.QA,
    // envBaseURL: process.env.ENV_BASE_URL || 'envBaseURL',
    // accessToken: process.env.ACCESS_TOKEN || 'accessToken',
  },

  /* Configure projects for major browsers -*/
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
        // browserName:'chromium',
        // channel:'chrome'
      },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
