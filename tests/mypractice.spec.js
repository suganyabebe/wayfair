   
import{test,expext} from "@playwright/test"
test('handling windows',async({page})=> {

    await page.goto("https://demoqa.com/webtables");
    const pagetitle=await page.title();
    console.log(pagetitle);


})