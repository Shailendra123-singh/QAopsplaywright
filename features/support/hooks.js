const playwright = require('playwright');
const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');

Before(async function () {
    const browserName = (process.env.BROWSER || 'chromium').toLowerCase();
    const headless = process.env.HEADLESS === 'true'; // defaults to headed (false) unless HEADLESS=true

    let browserType;
    if (browserName === 'firefox') {
        browserType = playwright.firefox;
    } else if (browserName === 'webkit' || browserName === 'safari') {
        browserType = playwright.webkit;
    } else {
        browserType = playwright.chromium;
    }
  this.browser = await browserType.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

AfterStep(async function ({ result }) {
  // Take a screenshot after any failed step.
  //if any step fails, it will take a screenshot and save it as 'screenshot.png' in the current directory.
  if (result.status === Status.FAILED) {
    await this.page.screenshot({ path: 'screenshots1.png' });
  }
  else if (result.status === Status.PASSED) {
     console.log('Step passed successfully.');
  }
});

After(async function () {
  console.log('Closing the browser...');
  await this.browser.close();
});