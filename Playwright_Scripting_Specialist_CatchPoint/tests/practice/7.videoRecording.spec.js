import {test} from '@playwright/test';

test('Video recording', async({browser}) => {

    const context = await browser.newContext({recordVideo: {dir: 'test-results/videos/', size: {width: 1280, height: 720}}});
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.screenshot({path: 'test-results/screenshots/upload1.png'});
    await page.screenshot({path: 'test-results/screenshots/upload1.png', fullPage: true});
    await page.locator('#input.upload').screenshot({path: 'test-results/screenshots/upload2.png'});

    await page.close();
})
