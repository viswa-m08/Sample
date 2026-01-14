import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('Admin Login', async ({ page }) => {
      if (!process.env.ADMIN_URL) {
        throw new Error('ADMIN_URL environment variable is not set');
      }
    await page.goto(process.env.ADMIN_URL);

    const email = process.env.ADMIN_EMAIL!;
    const pass = process.env.ADMIN_PASS!;

    await page.getByPlaceholder('Email').fill(email)
    await page.getByPlaceholder('Password').fill(pass)

    await page.locator("//button[text()='Continue with Email']").click()

    await expect(page).toHaveURL(/.*\/orders/);

    await page.context().storageState({ path: 'adminAuth.json' });
  });
});
