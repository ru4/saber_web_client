import { expect, test } from '@playwright/test';

import { createTestClient } from '../utils/client_helpers';

test('Search for client by name and navigate to detail', async ({ page }) => {
  const { id, name } = await createTestClient(page);

  await page.goto('/client/');

  // 1. Perform Search
  const searchInput = page.getByLabel('Search');
  await searchInput.fill(name);
  await searchInput.press('Enter');

  // 2. Locate the row for this specific client
  const resultRow = page.locator('tr').filter({ hasText: name }).first();

  // 3. OPTIONAL: Verify the ID is visible in the text (since your HTML shows "ID: #23684")
  await expect(resultRow).toContainText(`#${id}`);

  // 4. FIX: Click the "View Details" button instead of a non-existent link
  // We target the button by its title attribute
  const viewButton = resultRow.locator('button[title="عرض التفاصيل"]');
  await viewButton.click();

  // 5. Verify navigation
  await expect(page).toHaveURL(new RegExp(`/client/detail/${id}/`));
});

test('Search for client by passport number and navigate to detail', async ({ page }) => {
  const { id, passport } = await createTestClient(page);

  await page.goto('/client/');

  // 1. Perform Search
  const searchInput = page.getByLabel('Search');
  await searchInput.fill(passport);
  await searchInput.press('Enter');

  // 2. Locate the row for this specific client
  const resultRow = page.locator('tr').filter({ hasText: passport });

  // 3. OPTIONAL: Verify the ID is visible in the text (since your HTML shows "ID: #23684")
  await expect(resultRow).toContainText(`#${id}`);

  // 4. FIX: Click the "View Details" button instead of a non-existent link
  // We target the button by its title attribute
  const viewButton = resultRow.locator('button[title="عرض التفاصيل"]');
  await viewButton.click();

  // 5. Verify navigation
  await expect(page).toHaveURL(new RegExp(`/client/detail/${id}/`));
});

test('Searching for non-existing client shows "No Data" message', async ({ page }) => {
  await page.goto('/client/');

  // 1. Enter a name that definitely doesn't exist
  const fakeName = `NonExistentUser_${Math.random().toString(36).substring(7)}`;

  const searchInput = page.getByLabel('Search');
  await searchInput.fill(fakeName);
  await searchInput.press('Enter');

  // 2. Wait for the loading state to finish (if your table has a spinner)
  // This ensures the "No Data" message isn't just showing from a previous state
  await expect(page.locator('.spinner-border')).not.toBeVisible();

  // 3. Locate the specific row with the "No Data" text
  // We target the <td> with the specific classes and text from your HTML
  const noDataCell = page.locator('td.text-center.text-muted', { hasText: 'لا توجد بيانات' });

  // 4. Verification
  await expect(noDataCell).toBeVisible();

  // Also verify it spans the whole table (colspan="100%")
  await expect(noDataCell).toHaveAttribute('colspan', '100%');
});
