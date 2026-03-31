import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const title = await page.title();

  // Expect a title "to contain" a substring.
  expect(title).toContain('Playwright');
});
