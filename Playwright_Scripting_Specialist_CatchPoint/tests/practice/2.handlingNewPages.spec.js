import {test} from '@playwright/test';

test('Launching different browsers', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    const [newPage] = await Promise.all([ context.waitForEvent('page'), page.click('#id')])
    // await newPage.waitForLoadState('domcontentloaded');
    await newPage.waitForLoadState();
    console.log(await newPage.title())
    await context.close();
})