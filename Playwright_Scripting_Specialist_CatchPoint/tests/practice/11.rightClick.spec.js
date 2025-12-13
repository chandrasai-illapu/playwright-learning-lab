import {test, devices} from '@playwright/test';

test('Right Click', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    
    await page.locator('#menu_admin_viewAdminModule').click({button: 'right'}); // Right click on the Admin menu
    await page.close();
})
