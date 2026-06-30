import { Page, expect } from '@playwright/test';

export class FlipkartSearchResultsPage {
  constructor(private page: Page) {}

  async verifyProductVisible(productName: string) {
    // Wait for at least one product card to render
    await this.page.waitForSelector('div[data-id]', { timeout: 30000 });

    // Assert at least one result title contains the product name (case-insensitive)
    const match = this.page.locator('div[data-id]').filter({
      hasText: new RegExp(productName, 'i'),
    });

    await expect(match.first()).toBeVisible({ timeout: 15000 });
  }

  async getResultCount(): Promise<number> {
    await this.page.waitForSelector('div[data-id]', { timeout: 30000 });
    return this.page.locator('div[data-id]').count();
  }
}
