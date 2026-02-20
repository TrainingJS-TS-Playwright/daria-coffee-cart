import { expect, Locator } from '@playwright/test';
export class CoffeeCardComponent {
    protected rootElement: Locator;
    protected name: Locator;
    protected cost: Locator;
    protected cup: Locator;
    constructor(rootElement: Locator) {
        this.rootElement = rootElement;
        this.name = rootElement.locator('h4');
        this.cost = rootElement.locator('h4 small');
        this.cup = rootElement
    }
    async getName(): Promise<string> {
        // console.log('got name!');
        const fullText = await this.rootElement.locator('h4').innerText();
        const nameText = fullText.split('$')[0].trim();
        
        // console.log(`Name: [${nameText}]`);
        return nameText;
    }


    async getCost(): Promise<string> {
        return this.cost.innerText();
    }
    async click(): Promise<void> {
        
        await this.cup.click();

    }
}