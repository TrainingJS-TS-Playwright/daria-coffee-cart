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
        await this.waitForSelectorCup();
    }

    async getCupByName(name: string): Promise<CoffeeCardComponent> {
        // const cupLocator = this.page.locator('ul').filter({ hasText: name }).locator('li').filter({ hasText: name });
        // await expect(cupLocator.first()).toBeVisible();
        // return new CoffeeCardComponent(cupLocator.first());
        const cups = await this.getCups();
        for (const cup of cups) {
            const cupName = await cup.getName();
            if (cupName === name) {
                return cup;
            }
        }
    }
    async getCups(): Promise<CoffeeCardComponent[]> {
        const cupLocators = this.page.locator('#app > div:nth-child(3) > ul > li,  #app > div:nth-child(4) > ul > li');
        const count = await cupLocators.count();
        const cups: CoffeeCardComponent[] = [];
        for (let i = 0; i < count; i++) {
            cups.push(new CoffeeCardComponent(cupLocators.nth(i)));
        }
        return cups;
    }

    async getTotal(): Promise<String> {
        return await this.totalElement.innerText();
    }

    async totalToHaveText(expectedText: string): Promise<void> {
        await expect(this.totalElement).toHaveText(expectedText);
    }

    async getTitle(): Promise<String> {
        return await this.title.innerText();
    }

    async waitForSelectorCup(): Promise<void> {
        await this.page.waitForSelector('.cup');
    }
}