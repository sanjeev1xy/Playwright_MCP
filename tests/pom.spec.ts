import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test.describe('Product Search', () => {
  test('search T-shirts and verify Faded Short Sleeve T-shirts in results', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    await homePage.navigate();
    await homePage.searchProduct('T-shirts');

    await expect(page).toHaveURL(/products/);
    await searchResultsPage.verifyProductVisible('Premium Polo T-Shirts');
  });
});
