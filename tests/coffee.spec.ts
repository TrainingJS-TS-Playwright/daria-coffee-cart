import { test, expect } from '../fixtures/fixturePage';
import { checkoutUser } from '../testData/userData';

test('Verify page title and purchase Espresso Con Panna', async ({ menuPage, cartPage, page }) => {
    // 1. Navigate to the base URL
    await menuPage.navigate();
    await page.waitForSelector('.cup'); 

    // 2. Verify the page title 
    const pageTitle = await menuPage.getTitle();
    console.log(`Page Title: ${pageTitle}`);
    expect(pageTitle).toContain('Coffee cart');

    // 3. Find specific coffee by its name string
    const coffeeName = 'Espresso Con Panna';
    const espresso = await menuPage.getCupByName(coffeeName);

    // 4. Get the price before clicking
    const price = await espresso.getCost();
    console.log(`Adding ${coffeeName} to cart. Price: ${price}`);

    // 5. Add coffee to cart
    await espresso.click();

    // 6. Verify that the total price in the checkout button matches the coffee price
    const total = await menuPage.getTotal();
    expect(total).toContain(price);
    console.log(`Success! Total updated to: ${total}`);

    // 7. Open the cart page
    await page.locator('a[aria-label="Cart page"]').click();

    // 8. Verify that the specific coffee item is visible in the cart before removal
    await expect(page.getByText('Espresso Con Panna$14.00 x 1')).toBeVisible();

    // 9. Remove the "Espresso Con Panna" from the cart
    await cartPage.removeItem(coffeeName);

    // 10. Verify the cart is empty (check if there are no items left)
    const itemsCount = await cartPage.getItemsCount();
    expect(itemsCount).toBe(0);
    console.log('Cart is empty after removing the item.');

    // 11. Go to menu page
    await page.locator('a[aria-label="Menu page"]').click();

    // 12. Add a "Cappuccino" to the cart.
    const coffeeName2 = 'Cappuccino';
    const cappuccino = await menuPage.getCupByName(coffeeName2);
    await cappuccino.click();

    // 13. Open cart
    await page.locator('a[aria-label="Cart page"]').click();

    // 14. Verify that the specific coffee item is visible in the cart before removal
    await expect(page.locator('.list-item').filter({ hasText: 'Cappuccino$19.00 x 1' })).toBeVisible();

    // 15. Increase the quantity of the "Cappuccino" to 2.
    await page.getByRole('button', { name: 'Add one Cappuccino' }).click();

    // 16. Verify the total price updates correctly.
    const cappuccionTotal = await cartPage.getTotal();
    expect(cappuccionTotal).toContain("Total: $38.00");

    // 17. Click "Checkout."
    await page.locator('button.pay').click();

    // 18. Fill in the "Name" and "Email" fields in the modal.
    await cartPage.fillCheckoutDetails(checkoutUser.name, checkoutUser.email);

    // 19. Submit the form and verify the success message appears.
    await cartPage.submitOrder();
    await cartPage.verifySuccessMessage();

    // 20. Close the success message and verify the cart is now empty.
    await page.locator('a[aria-label="Cart page"]').click();
    const itemsCount2 = await cartPage.getItemsCount();
    expect(itemsCount2).toBe(0);

    console.log('All tests passed!!!');
});
