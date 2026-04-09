import { expect, test } from '@playwright/test';

import { createTestClient } from '../utils/client_helpers';

test('Clear text and date fields', async ({ page }) => {
  const { id: clientId } = await createTestClient(page);
  await page.goto(`/client/${clientId}/`);

  // 1. Clear standard inputs
  await page.getByPlaceholder('رقم الطلب').clear();
  await page.getByPlaceholder('رقم الخطاب').clear();

  // 2. Clear Date field (setting to empty string clears the HTML5 date picker)
  await page.locator('input[type="date"]').nth(0).fill('');

  // Verify the Save button is enabled because the form changed
  await expect(page.getByRole('button', { name: 'حفظ' })).toBeEnabled();

  // 3. Click Save
  await page.getByRole('button', { name: 'حفظ' }).click();

  // 4. Verify we are redirected to the client detail page
  await expect(page).toHaveURL(/\/client\/detail/);

  await expect(page.getByText('تم تحديث بيانات العميل')).toBeVisible();
});

test('Clear v-select fields safely', async ({ page }) => {
  const { id: clientId } = await createTestClient(page);
  await page.goto(`/client/${clientId}/`);

  // 1. Clear Office (The first v-select-bootstrap)
  const officeSelect = page.locator('.v-select-bootstrap').nth(0);
  await officeSelect.locator('.vs__clear').click();

  // 2. Clear Agent (The second v-select-bootstrap)
  const agentSelect = page.locator('.v-select-bootstrap').nth(1);
  await agentSelect.locator('.vs__clear').click();

  // Verify they are cleared (the selection text should disappear)
  await expect(officeSelect.locator('.vs__selected')).not.toBeVisible();

  // Verify the Save button is enabled because the form changed
  await expect(page.getByRole('button', { name: 'حفظ' })).toBeEnabled();

  await page.click('button:has-text("حفظ")');
  await expect(page.getByText('تم تحديث بيانات العميل')).toBeVisible();
});

test('Clear client photos', async ({ page }) => {
  const { id: clientId } = await createTestClient(page);
  await page.goto(`/client/${clientId}/`);

  // 1. Target the Avatar photo specifically by ID
  const avatarContainer = page.locator('#avatar-photo');
  await avatarContainer.locator('button.btn-remove').click();

  // 2. Target the Passport photo specifically by ID
  const passportContainer = page.locator('#passport-photo');
  await passportContainer.locator('button.btn-remove').click();

  // Verify the Save button is enabled because the form changed
  await expect(page.getByRole('button', { name: 'حفظ' })).toBeEnabled();

  // 3. Save
  await page.click('button:has-text("حفظ")');

  // 4. Verify success
  await expect(page.getByText('تم تحديث بيانات العميل')).toBeVisible();
});

test('Verify detail page shows empty states after clearing', async ({ page }) => {
  const { id: clientId } = await createTestClient(page);
  await page.goto(`/client/${clientId}/`);

  // --- ACTIONS: Clearing the fields ---
  await page.getByPlaceholder('رقم الطلب').clear();
  await page.getByPlaceholder('رقم الخطاب').clear();
  await page.locator('input[type="date"]').nth(0).fill('');

  // Clear v-selects using the .v-select-bootstrap locator we discussed
  await page.locator('.v-select-bootstrap').nth(0).locator('.vs__clear').click();
  await page.locator('.v-select-bootstrap').nth(1).locator('.vs__clear').click();

  // Clear Photos using your new IDs
  await page.locator('#avatar-photo .btn-remove').click();
  await page.locator('#passport-photo .btn-remove').click();

  // Save changes
  await page.click('button:has-text("حفظ")');

  // --- VERIFICATION: Detail Page ---
  const officeCard = page.locator('.card', { hasText: 'بيانات المكتب والخطاب' });

  const fieldsToVerify = [
    { label: 'رقم الطلب', container: '.col-4' },
    { label: 'رقم الخطاب', container: '.col-4' },
    { label: 'تاريخ الخطاب', container: '.col-4' },
    { label: 'اسم المكتب', container: '.col-6' },
    { label: 'اسم المندوب', container: '.col-6' },
  ];

  for (const field of fieldsToVerify) {
    // 1. Find the specific column that contains the EXACT label text
    const fieldColumn = officeCard.locator(field.container).filter({
      has: page.locator('label', { hasText: field.label }),
    });

    // 2. Target the value div (updated to match the new fw-bold/fw-medium classes)
    const valueDiv = fieldColumn.locator('.fw-bold, .fw-medium');

    // 3. Verify it has the dash
    await expect(valueDiv).toHaveText('-');
  }

  // 2. Verify Photo <img> is gone
  // It expects <span class="avatar"> with NO <img> tag inside
  const avatarSpan = page.locator('.avatar.avatar-xl');
  await expect(avatarSpan.locator('img')).toHaveCount(0);

  // 3. Verify Passport <a> link is gone
  // Looking for the specific class you mentioned
  const passportLink = page.locator('a.input-group-text');
  await expect(passportLink).not.toBeVisible();

  console.log('Successfully verified all empty states on the detail page.');
});
