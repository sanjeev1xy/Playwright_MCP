import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

test.describe('AutomationExercise - Product Search', () => {
  test.setTimeout(60000);

  test('Search for T-shirts and verify Faded Short Sleeve T-shirts is listed', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    // Step 1: Open website
    await homePage.navigate();

    // Step 2: Navigate to Products and search
    await homePage.searchProduct('T-shirts');

    // Step 3: Verify URL is on products/search page
    await expect(page).toHaveURL(/products/);

    // Step 4: Verify "Faded Short Sleeve T-shirts" is listed in results
    await searchResultsPage.verifyProductVisible('Faded Short Sleeve T-shirts');
  });
});
