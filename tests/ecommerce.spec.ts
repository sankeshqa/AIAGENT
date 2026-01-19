import { test, expect } from '@playwright/test';
import { PracticePage } from '../src/pages/PracticePage';

test.describe('E-Commerce Product Addition Tests', () => {
  let practicePage: PracticePage;

  test.beforeEach(async ({ page }) => {
    practicePage = new PracticePage(page);
    await practicePage.goto('https://rahulshettyacademy.com/loginpagePractise/');
  });

  test('should login, add iPhone X to cart, and verify product in cart', async ({ page }) => {
    // Login with credentials
    await practicePage.loginWithCredentials('rahulshettyacademy', 'Learning@830$3mK2');
    
    // Add iPhone X to cart
    await practicePage.addIPhoneXToCart();
    
    // Small delay to ensure product is added
    await page.waitForTimeout(2000);

    // Navigate to cart
    await practicePage.goToCart();
    
    // Take screenshot for debugging
    await page.screenshot({ path: 'checkout-page.png' });
    
    //Log cart item names
    const cartItems = await practicePage.getCartItemNames();
    console.log('Items in cart:', cartItems);
    
    // Verify product is in cart
    const isProductInCart = await practicePage.isProductInCart('iphone X');
    expect(isProductInCart).toBeTruthy();
  });
});
