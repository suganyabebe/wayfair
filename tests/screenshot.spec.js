import {test,expect} from '@playwright/test';
test('launch url' ,async({page}) => {
    await page.goto("https://www.google.com/");

    const searchbar = await page.locator('textarea.gLFyf'); // ---> locator kulla id name enter pannirkan
   await searchbar.fill("computer");
   await page.waitForTimeout(3000);
   await searchbar.click("textarea.gLFyf");
   await page.waitForTimeout(3000);
   await searchbar.screenshot({path : "google.png"});//-->file name is google.png

})
