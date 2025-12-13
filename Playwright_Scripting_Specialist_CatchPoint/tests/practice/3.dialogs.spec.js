import {test} from '@playwright/test';

test('alert dialog', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    page.on('dialog', async dialog=>{
        expect.soft(dialog.type()).toContain('alert')
        expect.soft(dialog.message()).toContain('You are attempting to logout');
        await dialog.accept()
        // await dialog.dismiss()
    })

     await page.close();
})

test('confirm dialog', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    page.on('dialog', async dialog=>{
        expect.soft(dialog.type()).toContain('confirm')
        expect.soft(dialog.message()).toContain('You are attempting to logout');
        await dialog.accept()
        // await dialog.dismiss()
    })

     await page.close();
})

test('prompt dialog', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    page.on('dialog', async dialog=>{
        expect.soft(dialog.type()).toContain('prompt')
        expect.soft(dialog.message()).toContain('You are attempting to logout');
        await dialog.accept('Chandra Sai Illapu')
        // await dialog.dismiss()
    })

    await page.click('#showAlert');
    await page.close();
})