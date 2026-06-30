import { Page } from '@playwright/test';

export class HomePage {
  private readonly url = 'https://automationexercise.com/';
  private readonly searchInput = '#search_product';
  private readonly searchButton = '#submit_search';

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(this.url);
  }

  async searchProduct(query: string) {
    await this.page.click('a[href="/products"]');
    await this.page.waitForURL('**/products');
    await this.page.fill(this.searchInput, query);
    await this.page.click(this.searchButton);
  }
}
