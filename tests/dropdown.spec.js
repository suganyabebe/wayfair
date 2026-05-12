import {test,expect, chromium} from '@playwright/test';
test('handling dropdown and record video' ,async({page}) => {

    // in built fixture
    //browser
    //context
    //page
    const browser=await chromium.launch();// do max,min,headless,viewpoint do that
    const context=await browser.newContext();

    recordVideo:{
        dir: 'recorder/'
    }
});
    const page=await context.newPage();
    //page-->a tab in a window
    // to handle dropdown using selectoption
    // selectoptions()->handle dropdown
    //value
    //label
    //index
    await page.goto ("");
    await page.selectoption('#course',{value:'net'});
    await