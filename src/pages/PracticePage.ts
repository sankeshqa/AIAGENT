import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PracticePage extends BasePage {
  // Login Page Locators
  private readonly emailInput = 'input[name="username"]';
  private readonly passwordInput = 'input[name="password"]';
  private readonly signInButton = '#signInBtn';

  // Product Page Locators
  private readonly productList = '.card';
  private readonly addToCartButtons = 'button:has-text("Add")';

  constructor(page: Page) {
    super(page);
  }

  async loginWithCredentials(email: string, password: string) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.signInButton);
    // Wait for redirect to shop page
    await this.page.waitForURL(/shop/, { timeout: 30000 });
    await this.page.waitForTimeout(2000);
  }

  async selectProductByName(productName: string) {
    const products = await this.page.locator(this.productList).all();
    
    for (const product of products) {
      const text = await product.textContent();
      if (text && text.toLowerCase().includes(productName.toLowerCase())) {
        const addBtn = product.locator(this.addToCartButtons);
        await addBtn.click();
        console.log(`Added ${productName} to cart`);
        break;
      }
    }
  }

  async addIPhoneXToCart() {
    await this.selectProductByName('iphone X');
  }

  async goToCart() {
    // Scroll up to see the checkout button
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(500);
    
    // The checkout button shows "Checkout ( X )" where X is item count
    const checkoutButton = this.page.locator('button:has-text("Checkout")').first();
    await checkoutButton.click();
    
    await this.page.waitForURL(/checkout/, { timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  async getCartItemsCount(): Promise<number> {
    try {
      const items = await this.page.locator('tr[class*="cart"]').count();
      return items;
    } catch {
      return 0;
    }
  }

  async getCartItemNames(): Promise<string[]> {
    const names: string[] = [];
    
    // Look for product rows with links
    const productLinks = await this.page.locator('tr td a').all();
    
    for (const link of productLinks) {
      const text = await link.textContent();
      if (text && text.trim()) {
        names.push(text.trim());
      }
    }
    
    return names;
  }

  async proceedToCheckout() {
    await this.page.click('button.btn-success');
    await this.page.waitForURL(/checkout/, { timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  async isProductInCart(productName: string): Promise<boolean> {
    try {
      const items = await this.getCartItemNames();
      return items.some(item => item.toLowerCase().includes(productName.toLowerCase()));
    } catch {
      return false;
    }
  }
}
