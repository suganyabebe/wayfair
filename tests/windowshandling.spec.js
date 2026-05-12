import{test,expect} from "@playwright/test"
test('handling windows',async()=> {

    const browser = await chromium.launch({ headless: false });//by using this code we open multiple browsers
    const context = await browser.newContext();
    const page = await context.newPage();  

    await page.goto("https://www.amazon.in"); 
    await page.fill('input[id="twotabsearchtextbox"]','iphone');
    await page.keyboard.press('Enter');

//waitfor loadstate -->3 types of loadstate
//1.networkidle
//2.domcontentloaded
//3.load

const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Apple iPhone 14 Pro Max (256GB) - Deep Purple')

]);
await newPage.waitForLoadState('domcontentloaded');
await newPage.click('text=Add to Cart');

const tabs = await context.pages();//store multiple tabs in array

const youtube=tabs[2];

})
