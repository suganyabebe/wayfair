import {test,expect} from '@playwright/test';
test(' launch url',async({page}) => {
    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(3000);
    try{// if suppose ad is not available means we can ues try catch it check add not means ignore go to nextstep

    
    await page.locator(".b3wTlE").click();
        await page.waitForTimeout(3000);
    }catch(e){// e=>error
    }
       await page.locator("(//input[@name='q'])[1]").fill('kurties');
       await page.keyboard.press("Enter");
               await page.waitForTimeout(3000);
               await page.locator ("(//img[@class='MZeksS'])[1]").click();
             await page.waitForTimeout(3000);
             await page.locator("//div[text()='Add to cart']").click();

//await addToCart.scrollIntoViewIfNeeded();
//await addToCart.click();
                          await page.waitForTimeout(3000);
       // await page.locator("/html/body/div[1]/div/div[1]/div/div/div/div/div/div[2]/div[2]/div/div/div/div/div/div/div/div[2]/div[2]").click();
        //await page.locator("//div[text()='Continue']").click();



        })