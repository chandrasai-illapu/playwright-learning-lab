import {test} from '@playwright/test';

test('download Files', async({page}) => {

    // Use .setInputFiles() on the <input type="file"> element.
    //single file
    await page.goto('https://opensource-demo.orangehrmlive.com/');
   
    const [download] = await Promise.all([page.waitForEvent('download'), page.click])
    const path = await download.path();
    await download.saveAs('test-results/downloads/file1.csv');
    console.log(`File downloaded to: ${path}`);
    await page.close();
})
