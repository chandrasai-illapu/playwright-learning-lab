import {test} from '@playwright/test';

test('screenshot', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.screenshot({path: 'test-results/screenshots/upload1.png'});
    await page.screenshot({path: 'test-results/screenshots/upload1.png', fullPage: true});
    await page.locator('#input.upload').screenshot({path: 'test-results/screenshots/upload2.png'});

    await page.close();
})
