import { expect, test } from '@playwright/test';

test('can logout successfully', async ({ page }) => {
  await page.goto('/');

  // 1. Click the dropdown toggle to make the menu appear
  // We target the link that contains the username
  await page.locator('a.dropdown-toggle').click();

  // 2. Now the button is visible and actionable
  const logoutBtn = page.getByRole('button', { name: /تسجيل خروج/i });

  // 3. Click it
  await logoutBtn.click();

  // 4. Verify we are redirected to login
  await expect(page).toHaveURL(/\/login/);
});
