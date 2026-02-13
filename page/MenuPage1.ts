import { Locator, Page } from '@playwright/test';
import { CoffeeCardComponent } from '../component/CoffeCardComponent';
import { BasePage } from './basePage';

export class MenuPage extends BasePage {

    private title: Locator;

    private totalElement: Locator;
    private cupsLocator: Array<CoffeeCardComponent>;

    constructor(page: Page) {
        super(page);
        this.title = page.locator('title');
        this.totalElement = page.locator('[data-test=checkout]');
        this.cupsLocator = [];
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://coffee-cart.app');
    }


    async getCupByName(name: string): Promise<CoffeeCardComponent> {
        const cups = await this.getCupsLocator();
        for (const cup of cups) {
            const currentName = await cup.getName();
            if (currentName.trim() === name.trim()) {
                return cup;
            }
        }
        throw new Error(`Coffee with name "${name}" not found on the menu!`);
    }


    async getCupsLocator(): Promise<Array<CoffeeCardComponent>> {
        this.cupsLocator = [];
        const locators = await this.page.locator('.cup').all();
        for (let locator of locators) {
            const cup = new CoffeeCardComponent(locator);
            this.cupsLocator.push(cup);
        }
        return this.cupsLocator;
    }

    async getTotal(): Promise<String> {
        return await this.totalElement.innerText();
    }
    async getTitle(): Promise<String> {
        return await this.title.innerText();
    }
}