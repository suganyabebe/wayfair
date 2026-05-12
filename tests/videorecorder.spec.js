import {test,expect} from '@playwright/test';

const { test } = require('@playwright/test');

    test('Record video manually', async ({ browser }) => {

    const context = await browser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: { width: 1280, height: 720 }
        }
    });

    const page = await context.newPage();

    await page.goto('https://www.google.com/');
    await page.click('[class="gLFyf"]');

    await context.close(); 

})