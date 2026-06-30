import { Page, expect } from '@playwright/test';

export class SearchResultsPage {
  constructor(private page: Page) {}

  async verifyProductVisible(productName: string) {
    const product = this.page.locator('.productinfo p', { hasText: productName });
    await expect(product).toBeVisible({ timeout: 15000 });
  }

  async getSearchedProductsHeading(): Promise<string> {
    return this.page.locator('h2.title.text-center').innerText();
  }
}
