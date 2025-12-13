import {test, devices} from '@playwright/test';

test('Keyboard actions', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.keyboard.type('Hello World'); // Type text

    await page.keyboard.press('Enter'); // Press Enter key
    // or
    await page.keyboard.down('Enter'); // Hold down Enter key
    await page.keyboard.up('Enter'); // Release Enter key

    //copy ctrl + a and ctrl + c and paste the text from locator 1 to locator 2 using keyboard actions
    await page.locator('#txtUsername').click(); // Click on the username field
    await page.keyboard.type('Admin'); // Type username
    await page.keyboard.press('Control+A'); // Select all text
    await page.keyboard.press('Control+C'); // Copy selected text
    //press tab
    await page.keyboard.press('Tab'); // Move to the next field
    await page.keyboard.press('Control+V'); // Paste copied text    
    await page.close();
})
