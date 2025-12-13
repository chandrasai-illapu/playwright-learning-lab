import {test} from '@playwright/test';

test('upload Files', async({page}) => {

    // Use .setInputFiles() on the <input type="file"> element.
    //single file
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.locator('#input.upload').setInputFiles(['test-data/file1.csv', 'test-data/file2.csv'])  
    await page.locator('#input.upload').setInputFiles([]) // delete upload files 

    // Multiple files:
    await page.setInputFiles('#input.upload', ['test-data/file1.csv', 'test-data/file2.csv'])  



    
    // If upload is triggered by button (no input visible):
    const [fileChooser] = await Promise.all([page.waitForEvent('filechooser'), page.click('#input.upload')]);
    await fileChooser.setFiles(['test-data/file1.csv', 'test-data/file2.csv']);
    // await fileChooser.setFiles([]) // delete upload files

    
    await page.close();
})
