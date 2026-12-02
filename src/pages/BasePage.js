export class BasePage {

    constructor(page) {
        this.page = page;
    }

    async goto() {
        throw new Error("goto() method must be implemented by child class");
    }

    async waitForReady() {
        await this.page.waitForLoadState('domcontentloaded');
    }
}