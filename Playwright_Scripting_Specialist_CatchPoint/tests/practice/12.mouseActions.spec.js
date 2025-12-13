import {test, devices} from '@playwright/test';

test('Mouse actions', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
   
    await page.mouse.move(100, 100); // Move the mouse to the coordinates (100, 100)
    await page.mouse.down(); // Press the left mouse button
    await page.mouse.move(200, 200); // Move the mouse to the coordinates (200, 200)
    await page.mouse.up(); // Release the left mouse button
    //  or
    await page.mouse.dragAndDrop({source: {x: 600, y: 600}, target: {x: 700, y: 700}}); // Drag and drop from (600, 600) to (700, 700)

    await page.mouse.click(300, 300); // Click at the coordinates (300, 300)
    await page.mouse.dblclick(400, 400); // Double-click at the coordinates (400, 400)

    await page.mouse.wheel(0, 100); // Scroll down by 100 pixels
    await page.mouse.wheel(0, -100); // Scroll up by 100 pixels
    
    await page.mouse.move(500, 500, {steps: 10}); // Move the mouse to (500, 500) with 10 steps
    
    await page.close();
})
