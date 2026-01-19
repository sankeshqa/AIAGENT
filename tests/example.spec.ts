import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('get started link', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await page.click('text=Get started');
    // You can continue with more assertions here
  });
});
