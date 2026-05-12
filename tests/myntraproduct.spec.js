import{test,expect} from "@playwright/test"
test('launch url',async({page})=> {

    await page.goto("https://www.myntra.com/");
    await page.locator('input[placeholder="Search for products, brands and more"]').fill('shirts');
    await page.keyboard.press('Enter');

    // Wait for products
    await page.waitForSelector('.product-base');

    // 1️⃣ Total number of products
    const productCount = await page.locator('.product-base').count();
    console.log('Total Products:', productCount);

    // 2️⃣ Get all prices
    const priceTexts = await page.locator('.product-price').allTextContents();

    // 3️⃣ Get all product names
    const productNames = await page.locator('.product-product').allTextContents();

    // Convert prices → numbers
    const prices = priceTexts.map(text =>
        parseInt(text.replace(/[^0-9]/g, ''))
    );

    console.log('All Prices:', prices);

    // 4️⃣ Find minimum price + index
    let minPrice = prices[0];
    let minIndex = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
            minIndex = i;
        }
    }

    console.log('Minimum Price:', minPrice);

    // 5️⃣ Product name of minimum price
    const minProductName = productNames[minIndex];
    console.log('Product with Minimum Price:', minProductName);

});



