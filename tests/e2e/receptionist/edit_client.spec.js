import { expect, test } from '@playwright/test';

import { createTestClient } from '../utils/client_helpers';

test('Edit existing client', async ({ page }) => {
  const { id: clientId } = await createTestClient(page);
  await page.goto(`/client/${clientId}/`);

  const nameInput = page.getByPlaceholder('الأسم');
  await expect(nameInput).not.toHaveValue('');

  const oldName = await nameInput.inputValue();

  const newName = `${oldName} (Edited)`;
  await nameInput.fill(newName);

  await page.click('button:has-text("حفظ")');

  await expect(page.getByText('تم تحديث بيانات العميل')).toBeVisible();

  await page.goto(`/client/detail/${clientId}/`);

  await expect(page.locator('body')).toContainText(newName);
});
