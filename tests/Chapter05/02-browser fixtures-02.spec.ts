import { test, expect } from '@playwright/test';

test('should share cookies between pages in the same context', async ({ context }) => {
  // Create two pages within the same context
  const page1 = await context.newPage();
  const page2 = await context.newPage();

  // Navigate first so the browser knows the domain
  await page1.goto('https://playwright.dev/');

  // Set a cookie for the correct domain
  await context.addCookies([
    {
      name: 'test_cookie',
      value: 'test_value',
      domain: '.playwright.dev',
      path: '/',
    }
  ]);

  // Navigate page2 to the same domain
  await page2.goto('https://playwright.dev/');

  // Verify that page2 has access to the same cookie
  const cookies = await context.cookies();
  const testCookie = cookies.find(c => c.name === 'test_cookie');

  expect(testCookie).toBeDefined();
  expect(testCookie?.value).toBe('test_value');

  // Clean up
  await page1.close();
  await page2.close();
});
