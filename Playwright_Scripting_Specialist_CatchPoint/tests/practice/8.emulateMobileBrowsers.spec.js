import {test, devices} from '@playwright/test';

test('Emulate Mobile Browser', async({browser}) => {

    const iphone = devices['iPhone 12'];
    const context = await browser.newContext({...iphone});
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.close();
})
