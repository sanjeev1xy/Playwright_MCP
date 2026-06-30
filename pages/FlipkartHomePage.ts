import { Page } from '@playwright/test';

export class FlipkartHomePage {
  private readonly url = 'https://www.flipkart.com/';
  private readonly searchInput = 'input[name="q"]:not([readonly])';
  private readonly searchButton = 'button[type="submit"]';

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async closeLoginPopup() {
    try {
      // Flipkart shows a login modal on first visit — close it
      const closeBtn = this.page.locator('button._2KpZ6l._2doB4z');
      await closeBtn.waitFor({ state: 'visible', timeout: 6000 });
      await closeBtn.click();
    } catch {
      // Popup did not appear — safe to continue
    }
  }

  async searchProduct(query: string) {
    await this.page.locator(this.searchInput).fill(query);
    await this.page.locator(this.searchInput).press('Enter');
    await this.page.waitForURL(/search/, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }
}
