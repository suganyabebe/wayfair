import{test,expect} from '@playwright/test';
test ('popup handling',async({page} )=> {

    // simple alert --> only ok button visible

    // confirm alert-->"ok" and :cancel"

    //promptalert-->"text box"

    page.on('dialog', (dialog)=> { // page.on handling muliple alerts
        //page.ones=>handling single alert on;y
 

        // message()-->to get the text in the dailog box
        //type()-->to find out the type of alert
        //accept()-->to press ok
        // dissmiss()-->to press cancel

        console.log(await  dialog.message());
        console.log(await  dialog.type());
        dialog.accept('suganya');
        //if(dialog.type ==== 'alert')

    })
await page.goto("https://demoqa.com/alerts");
await page.click('[id="alertButton"]');
await page.waitForTimeout(2000);
await page.click('[id="confirmButton"]');
await page.waitForTimeout(2000);
await page.click('[id="promtButton"]');
await page.waitForTimeout(2000);



})
//const popup = await page.waitforEvent(popup);
//const popup=await Promise.all([
//page waitforEvent('popup')'
//page.click()
//])