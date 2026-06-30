import { test, expect } from '@playwright/test';
import { FlipkartHomePage } from '../pages/FlipkartHomePage';
import { FlipkartSearchResultsPage } from '../pages/FlipkartSearchResultsPage';

test.describe('Flipkart POM - Vivo mobile availability', () => {
  test.setTimeout(90000);

  test('should verify Vivo mobile phones are available on Flipkart', async ({ page }) => {
    const homePage = new FlipkartHomePage(page);
    const searchResultsPage = new FlipkartSearchResultsPage(page);

    // Step 1: Open Flipkart
    await homePage.navigate();

    // Step 2: Close login popup if it appears
    await homePage.closeLoginPopup();

    // Step 3: Search for Vivo mobiles
    await homePage.searchProduct('vivo mobile');

    // Step 4: Verify URL changed to search results
    await expect(page).toHaveURL(/search/);

    // Step 5: Verify at least one Vivo product is visible in results
    await searchResultsPage.verifyProductVisible('vivo');

    const count = await searchResultsPage.getResultCount();
    expect(count).toBeGreaterThan(0);

    console.log(`Found ${count} Vivo product(s) on Flipkart`);
  });
});
