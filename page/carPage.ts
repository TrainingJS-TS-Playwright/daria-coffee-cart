import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class CarPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async navigate(): Promise<void> {
        await this.page.goto('/cart');
    }

    async removeItem(itemName: string): Promise<void> {

        const itemRow = this.page.locator('.list-item').filter({ hasText: itemName });
        await itemRow.locator('button.delete').click();
    }

    async addOneMore(itemName: string) {
        await this.page.getByRole('button', { name: `Add one ${itemName}` }).click();
    }

    async getItemsCount(): Promise<number> {
        const count = await this.page.locator('.list-item').count();
        console.log(`Number of items in the cart: ${count}`);
        return count;
    }

    async getTotal(): Promise<string> {
        const totalText = await this.page.locator('[data-test="checkout"]').innerText();
        console.log(`Current total: ${totalText}`);
        return totalText;
    }


    async fillCheckoutDetails(name: string, email: string): Promise<void> {
        await this.page.locator('#name').fill(name);
        await this.page.locator('#email').fill(email);
    }


    async submitOrder(): Promise<void> {
        await this.page.locator('#submit-payment').click();
    }

    async verifySuccessMessage(): Promise<void> {
        const successMessage = this.page.locator('.snackbar.success');

        await expect(successMessage).toBeVisible();
        await expect(successMessage).toHaveText("Thanks for your purchase. Please check your email for payment.");
    }

}