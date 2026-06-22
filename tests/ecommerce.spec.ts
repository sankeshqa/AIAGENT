import { test, expect } from '@playwright/test';
import { PracticePage } from '../src/pages/PracticePage';

test.describe('E-Commerce Product Addition Tests', () => {
  let practicePage: PracticePage;

  test.beforeEach(async ({ page }) => {
    practicePage = new PracticePage(page);
    await practicePage.goto('https://rahulshettyacademy.com/loginpagePractise/');
  });

  test('should login, add iPhone X to cart, and verify product in cart', async () => {
    // Login with credentials
    await practicePage.loginWithCredentials('rahulshettyacademy', 'Learning@830$3mK2');
    
    // Wait for dashboard to load
    await practicePage.waitForPageLoad();

    // Add iPhone X to cart
    await practicePage.addIPhoneXToCart();

    // Navigate to cart
    await practicePage.goToCart();

    // Verify product is in cart
    const isProductInCart = await practicePage.isProductInCart('iphone X');
    expect(isProductInCart).toBeTruthy();

    // Verify cart items count is greater than 0
    const cartItemsCount = await practicePage.getCartItemsCount();
    expect(cartItemsCount).toBeGreaterThan(0);

    // Get and verify product names
    const cartItems = await practicePage.getCartItemNames();
    expect(cartItems.length).toBeGreaterThan(0);
    console.log('Cart items:', cartItems);
  });

  test('should complete checkout after adding product to cart', async () => {
    // Login with credentials
    await practicePage.loginWithCredentials('rahulshettyacademy', 'learning');
    
    // Wait for dashboard to load
    await practicePage.waitForPageLoad();

    // Add iPhone X to cart
    await practicePage.addIPhoneXToCart();

    // Navigate to cart
    await practicePage.goToCart();

    // Verify product is in cart before checkout
    const isProductInCart = await practicePage.isProductInCart('iphone X');
    expect(isProductInCart).toBeTruthy();

    // Proceed to checkout
    await practicePage.proceedToCheckout();

    // Verify checkout page loaded
    const pageUrl = await practicePage.getPageURL();
    expect(pageUrl).toContain('checkout');
  });
});
