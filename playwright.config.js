// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  //retries: 1,
  //workers: 1, // Run tests in files in parallel
  // reteries =1 then it means if the test fails then it will run again for 1 time. 
  // If it fails again then it will be marked as failed. and if it passes then it will be marked as passed.
  //if it marked retries =100 then it means then test run again and again then pass 
  /* Run tests in files in parallel */
  timeout: 30 * 1000,
  reporter: [
    ['list'],
    ['monocart-reporter', {
      name: 'Executive Test Summary',
      outputFile: './monocart-report/index.html',

      // Custom metadata cards visible on top of the report
      tags: {
        smoke: { background: '#22c55e', color: '#fff' },
        regression: { background: '#3b82f6', color: '#fff' }
      },
      
      // Executive Metadata
      visitor: (/** @type {{ summary: { Environment: string; AppVersion: string; TestedBy: string; ExecutionType: string; }; }} */ data) => {
        data.summary = {
          Environment: 'Staging-US',
          AppVersion: 'v2.4.0',
          TestedBy: 'QA Automation Team',
          ExecutionType: 'Automated Regression'
        };
      }
    }]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    headless: true,
    screenshot: 'on',

    // Adding a user agent and extra headers helps bypass basic bot detection on sites like Amazon
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  },

  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        launchOptions: {
      args: ['--start-maximized'],
    },
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        trace: 'on',
      },
    },
  ],
});


