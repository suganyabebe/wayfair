//const{test,expect}=require('@playwright/test');

import{test,expect} from '@playwright/test';  //es module => that means new module

test('lanch url',async ({page}) => { //async ->to handle asychonoisation. codes rin paralley=> asynchronisation.

    await page.goto("https://www.bing.com/");

    await page.waitForTimeout(3000);

    //await page.goto("https://www.google.com/");

        await page.waitForTimeout(3000);

        await page.goForward("https://www.bing.com/");
                await page.waitForTimeout(3000);

        await page.goBack("https://www.bing.com/");
                        await page.waitForTimeout(3000);

                        await page.reload("https://www.bing.com/");
                                                await page.waitForTimeout(3000);

                       











})
