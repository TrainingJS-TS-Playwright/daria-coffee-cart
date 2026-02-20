import { Locator } from '@playwright/test';

export class CartItem {
    protected rootElement: Locator;
    protected name: Locator;
    protected unitDesc: Locator;
    protected cost: Locator;
    protected deleteButton: Locator;
    constructor(rootElement: Locator) {
        this.rootElement = rootElement;
        this.name = rootElement.locator('div').nth(0);
        this.unitDesc = rootElement.locator('div').nth(1);
        this.cost = rootElement.locator('div').nth(2);
        this.deleteButton = rootElement.locator('button.delete');
    }
    async getName(): Promise<string> {
        return this.name.innerText();
    }


    async getUnitDesc(): Promise<string> {
        return this.unitDesc.textContent().then(text => text?.slice(0, -2));
    }

    async getCost(): Promise<string> {
        return this.cost.innerText();
    }
    async clickDeleteButton(): Promise<void> {
        await this.deleteButton.click();
    }
}