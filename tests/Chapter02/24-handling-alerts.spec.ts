import { test, expect } from '@playwright/test';

test('handle all dialogs on the-internet.herokuapp.com', async ({ page }) => {
  page.on('dialog', async (dialog) => {
    console.log(`Dialog type: ${dialog.type()}, message: ${dialog.message()}`);

    if (dialog.type() === 'prompt') {
      await dialog.accept('some answer');   // fill prompt input
    } else if (dialog.type() === 'confirm') {
      await dialog.accept();                // click OK
    } else {
      await dialog.dismiss();               // dismiss alert
    }
  });

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Trigger alert
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  // Trigger confirm
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');

  // Trigger prompt
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: some answer');
});
