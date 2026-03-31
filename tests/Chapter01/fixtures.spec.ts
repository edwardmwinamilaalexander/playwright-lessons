import { test, expect } from '@playwright/test';


// is a pre-configured helper that sets up everything you need for your tests.
test('check API response', async ({ request }) => {
  const response = await request.get('https://api.github.com');
  expect(response.status()).toBe(200);
});