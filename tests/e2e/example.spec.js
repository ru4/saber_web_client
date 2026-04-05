import { expect, test } from '@playwright/test';

test('navigation works from Home to About', async ({ page }) => {
  // 1. Go to the home page
  await page.goto('/');

  // 2. Check for a heading (Vue 3 standard)
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();

  // 3. Click a RouterLink
  await page.click('text=About');

  // 4. Verify the URL change (Router 4)
  await expect(page).toHaveURL('/about');

  // 5. Verify the new component rendered
  await expect(page.getByText('This is the about page')).toBeVisible();
});
