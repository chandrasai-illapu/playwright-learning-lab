import {test} from '@playwright/test';

test('select dropdown for select tags', async({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.selectOption('select#formSelect', 'option1'); // option1 is the value attribute of the option tag
    await page.selectOption('select#formSelect', {value : 'option2'}); // value is the value attribute of the option tag
    await page.selectOption('select#formSelect', {label : 'INDIA'}); // label is the text displayed in the dropdown
    await page.selectOption('select#formSelect', {Text : 'INDIA'}); // Text is the text displayed in the dropdown
    await page.selectOption('select#formSelect', {index : 1}); // index is the index of the option tag in the dropdown
    
    await page.locator('select#formSelect').selectOption('option1');
    await page.locator('select#formSelect').selectOption({label : 'INDIA'});
    await page.locator('select#formSelect').selectOption({value : 'option2'});
    await page.locator('select#formSelect').selectOption({Text : 'INDIA'});
    await page.locator('select#formSelect').selectOption({index : 1});
    await page.locator('select#formSelect').selectOption({value : 'option2', index : 1});
    await page.close();
})
