import { test } from '../../fixtures/auth';
import { expect } from '@playwright/test';

// Test 1 — Inventory page loads
test('inventory page shows all products', async ({ loggedInPage }) => {
  const items = loggedInPage.locator('.inventory_item');
  await expect(items).toHaveCount(6);
});

// Test 2 — Add first item to cart
test('user can add an item to the cart', async ({ loggedInPage }) => {
  await loggedInPage
    .getByRole('button', { name: 'Add to cart' })
    .first()
    .click();
  const cartBadge = loggedInPage.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');
});


// Test 4 — Open product details page
test('user can open a product details page', async ({ loggedInPage }) => {
  await loggedInPage.locator('.inventory_item_name').first().click();
  await loggedInPage.waitForURL('**/inventory-item.html*');
  await expect(loggedInPage.locator('.inventory_details_name')).toBeVisible();
});

// Test 5 — Add and remove item from cart
test('user can add and remove an item from the cart', async ({
  loggedInPage,
}) => {
  const addButton = loggedInPage
    .getByRole('button', { name: 'Add to cart' })
    .first();
  await addButton.click();

  const removeButton = loggedInPage
    .getByRole('button', { name: 'Remove' })
    .first();
  await expect(removeButton).toBeVisible();
  await removeButton.click();

  const cartBadge = loggedInPage.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveCount(0);
});




// Test 8 — Complete checkout flow
test('user can complete checkout', async ({ loggedInPage }) => {
  await loggedInPage
    .getByRole('button', { name: 'Add to cart' })
    .first()
    .click();
  await loggedInPage.locator('.shopping_cart_link').click();
  await loggedInPage.waitForURL('**/cart.html');

  await loggedInPage.getByRole('button', { name: 'Checkout' }).click();
  await loggedInPage.waitForURL('**/checkout-step-one.html');

  await loggedInPage.getByPlaceholder('First Name').fill('Edward');
  await loggedInPage.getByPlaceholder('Last Name').fill('Tester');
  await loggedInPage.getByPlaceholder('Zip/Postal Code').fill('CR0 1AA');

  await loggedInPage.getByRole('button', { name: 'Continue' }).click();
  await loggedInPage.waitForURL('**/checkout-step-two.html');

  await loggedInPage.getByRole('button', { name: 'Finish' }).click();
  await loggedInPage.waitForURL('**/checkout-complete.html');

  await expect(loggedInPage.locator('.complete-header')).toHaveText(
    'Thank you for your order!',
  );
});

// Test 9 — Logout
test('user can log out', async ({ loggedInPage }) => {
  await loggedInPage.locator('#react-burger-menu-btn').click();
  await loggedInPage.locator('#logout_sidebar_link').click();

  await loggedInPage.waitForURL('https://www.saucedemo.com/');
  await expect(
    loggedInPage.getByRole('button', { name: 'Login' }),
  ).toBeVisible();
});

// Test 10 — Product images load
test('all product images load successfully', async ({ loggedInPage }) => {
  const images = loggedInPage.locator('.inventory_item_img img');
  const count = await images.count();

  for (let i = 0; i < count; i++) {
    const img = images.nth(i);
    await expect(img).toHaveAttribute('src', /.+/);
  }
});


// Test 11 — Display shopping cart after login
test('should display shopping cart after login', async ({ loggedInPage }) => {
  const cartLink = loggedInPage.locator('.shopping_cart_link');
  await expect(cartLink).toBeVisible();
});