import { test, expect } from '../fixtures/fixturePage';
import { checkoutUser } from '../testData/userData';

test('E2E coffee cart test', async ({ menuPage, cartPage }) => {
    // 1. Navigate to the base URL
    await menuPage.navigate();

    // 2. Verify the page title 
    const pageTitle = await menuPage.getTitle();
    console.log(`Page Title: ${pageTitle}`);
    expect(pageTitle).toContain('Coffee cart');

    // 3. Find specific coffee by its name string

    const coffeeName = 'Espresso Con Panna';
    const espresso = await menuPage.getCupByName(coffeeName);

    // 4. Get the price before clicking
    const price = await espresso.getCost();

    // 5. Add coffee to cart
    await espresso.click();

    // 6. Verify that the total price in the checkout button matches the coffee price
    const total = await menuPage.getTotal();
    expect(total).toContain(price);
    console.log(`Success! Total updated to: ${total}`);

    // 7. Open the cart page
    await cartPage.goToCartPage();

    // 8. Verify that the specific coffee item is visible in the cart before removal

    // await expect(await cartPage.getItemByName('Espresso Con Panna$14.00 x 1')).toBeVisible();
    const items = await cartPage.getCartItems();
    expect(items.length).toBe(1);
    let espressoConPanna = items[0];
    expect(await espressoConPanna.getName()).toBe('Espresso Con Panna');
    // console.log(`Item name in cart: ${await espressoConPanna.getName()}`);
    // console.log(`Item unit description in cart: ${await espressoConPanna.getUnitDesc()}`);
    expect((await espressoConPanna.getUnitDesc())).toBe('$14.00 x 1');


    // 9. Remove the "Espresso Con Panna" from the cart
    // await cartPage.removeItem(coffeeName);
    await espressoConPanna.clickDeleteButton();

    // 10. Verify the cart is empty (check if there are no items left)
    const itemsCount = await cartPage.getItemsCount();
    expect(itemsCount).toBe(0);
    console.log('Cart is empty after removing the item.');

    // 11. Go to menu page
    await menuPage.goToMenuPage();

    // 12. Add a "Cappuccino" to the cart.
    const coffeeName2 = 'Cappuccino';
    const cappuccino = await menuPage.getCupByName(coffeeName2);
    await cappuccino.click();

    // 13. Open cart
    await cartPage.goToCartPage();

    // 14. Verify that the specific coffee item is visible in the cart before removal
    await expect(await cartPage.getItemByName('Cappuccino$19.00 x 1')).toBeVisible();

    // 15. Increase the quantity of the "Cappuccino" to 2.
    await cartPage.addOneMore(coffeeName2);

    // 16. Verify the total price updates correctly.
    const cappuccionTotal = await cartPage.getTotal();
    expect(cappuccionTotal).toContain("Total: $38.00");

    // 17. Click "Checkout."
    await cartPage.clickPayButton();

    // 18. Fill in the "Name" and "Email" fields in the modal.
    await cartPage.fillCheckoutDetails(checkoutUser.name, checkoutUser.email);

    // 19. Submit the form and verify the success message appears.
    await cartPage.submitOrder();
    await cartPage.verifySuccessMessage();

    // 20. Close the success message and verify the cart is now empty.
    await cartPage.goToCartPage();
    const itemsCount2 = await cartPage.getItemsCount();
    expect(itemsCount2).toBe(0);

    console.log('All tests passed!!!');
});




test('E2E coffee cart test 2', async ({ menuPage, cartPage }) => {
    // 1. Navigate to the base URL
    await menuPage.navigate();

    // 2. Verify the page title 
    const pageTitle = await menuPage.getTitle();
    console.log(`Page Title: ${pageTitle}`);
    expect(pageTitle).toContain('Coffee cart');

    // 3. Find specific coffee by its name string

    const coffeeNames = {
        'Espresso Con Panna':2,
        'Cappuccino':1,
        'Espresso':3
    };
     for (const [coffeeName, count] of Object.entries(coffeeNames) as [string, number][]) {
        const coffee = await menuPage.getCupByName(coffeeName);
        for (let i = 0; i < count; i++) {
            await coffee.click();
        }
    }
    await menuPage.totalToHaveText('Total: $77.00');
    // await expect(await menuPage.getTotal()).toHaveText('Total: $77.00');
    await cartPage.goToCartPage();


    const items = await cartPage.getCartItems();
    expect(items.length).toBe(3);
    for (const item of items) {
        const name = await item.getName();
        let unitDesc = await item.getUnitDesc();

        await expect(['Espresso Con Panna', 'Cappuccino', 'Espresso']).toContain(name);
        await expect(await item.getUnitDesc()).toMatch(new RegExp(`.* x ${coffeeNames[name]}`));
    }

    
    console.log('All tests passed!!!');
});
