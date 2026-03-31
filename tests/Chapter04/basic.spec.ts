import { test, expect } from '@playwright/test';

test.describe('SweetShop basic tests with hooks', () => {

  // Runs once before ALL tests in this describe block
  test.beforeAll(async () => {
    console.log(' Starting SweetShop test suite');
  });

  // Runs before EACH test
  test.beforeEach(async ({ page }) => {
    console.log('Navigating to SweetShop homepage');
    await page.goto('https://sweetshop.netlify.app/');
  });

  // Runs after EACH test
  test.afterEach(async ({ page }, testInfo) => {
    console.log(`Finished test: ${testInfo.title}`);
  });

  // Runs once after ALL tests
  test.afterAll(async () => {
    console.log('SweetShop test suite completed');
  });

  // -------------------------
  // TESTS
  // -------------------------

  test('homepage loads and shows title', async ({ page }) => {
    await expect(page).toHaveTitle(/Sweet Shop/i);
  });

  test('products are visible on homepage', async ({ page }) => {
    // Correct selector for product cards
    const products = page.locator('.card');
    await expect(products).toHaveCount(4);
  });

  test('each product has name, price', async ({ page }) => {
    const firstProduct = page.locator('.card').first();

    await expect(firstProduct.locator('.card-title')).toBeVisible();
    await expect(firstProduct.locator('.card-text')).toBeVisible();
  
  });

});
