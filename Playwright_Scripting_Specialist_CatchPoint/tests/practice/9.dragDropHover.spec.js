import {test, devices} from '@playwright/test';

test('Hover, Drag and Drop', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.locator('#menu_admin_viewAdminModule').hover(); // Hover over the Admin menu
// or
    await page.hover('#menu_admin_viewAdminModule'); // Hover over the Admin menu using CSS selector

    const drag = page.locator('#drag')
    const drop = page.locator('#drop')
    await drag.dragTo(drop); // Drag the element with id drag to the element with id drop

    // or

    await page.dragAndDrop('#drag', '#drop'); // Drag the element with id drag to the element with id drop using CSS selector

    await page.close();
})
