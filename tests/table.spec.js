import{test,expect} from "@playwright/test"
test('handling windows',async()=> {

    const browser = await chromium.launch({ headless: false });//by using this code we open multiple browsers
    const context = await browser.newContext();
    const page = await context.newPage();  

    await page.goto("https://demoqa.com/webtables"); 
    const rows=await page.locator('//table/tbody/tr');
    const rowCount=await rows.count();
    console.log("number of rows in table is "+rowCount);    

    for(let i=0;i<rowCount;i++){
        const rowText=await rows.nth(i).textContent();
        console.log(rowText);

        if(rowText.includes("Cierra")){
            //await rows.nth(i).locator('text=Edit').click();
            //await page.fill('#firstName','Cierra');
            //await page.fill('#lastName','Vega');
            //await page.fill('#userEmail','cierra.vega@example.com');
            await rows.locator('td').nth(4).innerText();
            console.log(rowText);
    }   
    }

})