import { test, expect, Browser, Page, Locator, chromium } from '@playwright/test';
import { debug } from 'console';
import path from 'path';
 
test('Login to Saucedemo', async () => {
  // Launch browser
  const browser: Browser = await chromium.launch({ headless: false, slowMo: 200 });
  const page: Page = await browser.newPage();

  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');

  // Locators
  const username: Locator = page.locator('#user-name');
  const password: Locator = page.locator('#password');
  const loginButton: Locator = page.locator('#login-button');

  // Fill credentials (public test creds)
  await username.fill('standard_user');
  await password.fill('secret_sauce');

  // Click login
  await loginButton.click();

  // Assertion — check if redirected to inventory page
  await expect(page).toHaveURL(/inventory.html/);

  // Optional: Verify product list visible
  await expect(page.locator('.inventory_list')).toBeVisible();


  await page.screenshot({path : 'test.png'});

  // Close browser
  await browser.close();
});
