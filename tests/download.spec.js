import {test,expect} from '@playwright/test'
test ('launch url' , async({page}) => {

    page.setInputFiles('location','filepath');
   const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.click('#createPdf')  // Example button
    ]);

    await download.saveAs('downloads/invoice.pdf');
})