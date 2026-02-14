import { Locator, Page, expect } from '@playwright/test';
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
        await this.page.goto('/');
    }

    async getCupByName(name: string): Promise<CoffeeCardComponent> {
        const cupLocator = this.page.locator('ul').filter({ hasText: name }).locator('li').filter({ hasText: name });
        await expect(cupLocator.first()).toBeVisible();
        return new CoffeeCardComponent(cupLocator.first());
    }

    async getTotal(): Promise<String> {
        return await this.totalElement.innerText();
    }
    async getTitle(): Promise<String> {
        return await this.title.innerText();
    }
}