import {test, chromium, webkit, firefox} from '@playwright/test';

// not recommended to launch  this way - harcoded - it will raise conflicts, make use of palywright.config.js
test('Launching different browsers', async() => {

    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext({viewport: {width: 1280, height: 720}});
    const page1 = await context.newPage();
    await page1.goto('https://opensource-demo.orangehrmlive.com/');
    await browser.close();
    
    const browser2 = await webkit.launch({headless: false});
    const context2 = await browser2.newContext({viewport: {width: 1280, height: 720}});
    const page2 = await context2.newPage();
    await page2.goto('https://opensource-demo.orangehrmlive.com/');
    await browser2.close();

    const browser3 = await firefox.launch({headless: false});
    const context3 = await browser3.newContext({viewport: {width: 1280, height: 720}});
    const page3 = await context3.newPage();
    await page3.goto('https://opensource-demo.orangehrmlive.com/');
    await browser3.close();

    })


// recommended
/* use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
  } 
    
  and make sure fullyParallel : true*/

test('Launching different browsers', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.close();
    })