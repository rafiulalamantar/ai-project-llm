import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.productsTitle = page.getByText('Products', { exact: true });
    this.backpackProduct = page.getByText('Sauce Labs Backpack', { exact: true });
  }
}
