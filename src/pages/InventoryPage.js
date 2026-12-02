import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.sortProductsControl = page.getByRole('combobox', { name: 'Sort products' });
    }
}
