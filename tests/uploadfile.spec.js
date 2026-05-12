import {test,expect} from '@playwright/test'
test ('launch url' , async({page}) => {
    await page.goto("https://demoqa.com/upload-download");
    await page.locator("#uploadFile").setInputFiles("C:\Users\LENOVO\Downloads\IMG_20250719_214356.png");
    

})