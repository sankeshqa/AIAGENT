import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto('/login');
  });

  test('should display login page title', async ({ page }) => {
    const title = await loginPage.getPageTitle();
    expect(title).toContain('Login');
  });

  test('should successfully login with valid credentials', async () => {
    await loginPage.login('user@example.com', 'password123');
    // Add assertion after login
    // expect(loginPage.page.url()).toContain('/dashboard');
  });

  test('should display error message on failed login', async () => {
    await loginPage.login('invalid@example.com', 'wrongpassword');
    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBeTruthy();
  });
});
