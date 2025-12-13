
import {test, expect, request} from '@playwright/test'  ;

test('assert', async ({page})=>{

    await page.goto('https://www.amazon.in/s?k=iphone&ref=nb_sb_noss');
    const prices = await page.locator('span.a-price-whole');
    const filteredPrices = []

    for(let i = 0; i< await prices.count(); i++){
        if(i>1){break}
        await prices.nth(i).scrollIntoViewIfNeeded();
        filteredPrices.push(Number(await prices.nth(i).textContent()))
    }

    console.log("Filter" + filteredPrices)
    const bool = filteredPrices.every(price => price>50000)
    expect.soft(bool).toBeTruthy();

})


test('', async() => {
    var name = 'Chandra Sai illapu'

    let charCount = {}
    let duplicates = []

    for(let char of name){
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for(let char in charCount){
        if(charCount[char] > 1){
            duplicates.push(char)
        }
    }

    console.log("Duplicates: " + duplicates.join(', '));

    // Print the count of each character
    for(let char in charCount){
        console.log("Count value of: " + char + " is: " + charCount[char]);
    }


})