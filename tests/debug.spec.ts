import { test, expect } from '@playwright/test';
import { PracticePage } from '../src/pages/PracticePage';

test('find product selectors', async ({ page }) => {
  const practicePage = new PracticePage(page);
  
  // Navigate to login page
  await practicePage.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Login
  await practicePage.loginWithCredentials('rahulshettyacademy', 'Learning@830$3mK2');
  
  await page.waitForTimeout(2000);
  
  // Search for different selectors
  const appDiv = await page.locator('[app-root]').count();
  console.log(`\n=== Elements with [app-root]: ${appDiv} ===`);
  
  const products = await page.locator('.product').count();
  console.log(`=== Elements with .product class: ${products} ===`);
  
  const cards = await page.locator('.card').count();
  console.log(`=== Elements with .card class: ${cards} ===`);
  
  const items = await page.locator('[class*="item"]').count();
  console.log(`=== Elements with [class*="item"]: ${items} ===`);
  
  // Try to find iPhone by text
  const iPhoneText = await page.locator('text=iphone').count();
  console.log(`=== Elements containing 'iphone' text: ${iPhoneText} ===`);
  
  // Get parent of iphone text
  const iPhoneElement = page.locator('text=iphone').first();
  const iPhoneParent = iPhoneElement.locator('..');
  const iPhoneParentParent = iPhoneParent.locator('..');
  
  // Try to find the add button from this parent structure
  const allInParentParent = await iPhoneParentParent.locator('button').count();
  console.log(`\n=== Number of buttons in iphone element parent's parent: ${allInParentParent} ===`);
  
  // Let's get the structure
  const parentClasses = await iPhoneParentParent.getAttribute('class');
  console.log(`=== Classes of parent parent: ${parentClasses} ===`);
  
  // Get all buttons containing "Add"
  const addButtons = await page.locator('button:has-text("Add")').count();
  console.log(`\n=== Buttons with 'Add' text: ${addButtons} ===`);
});
