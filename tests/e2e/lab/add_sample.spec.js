import { expect, test } from '@playwright/test';

import { apiBaseURL } from '../../../playwright.config';
import { getBearerToken } from '../utils/auth_helpers';

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const randomString = (length) =>
  Math.random()
    .toString(36)
    .substring(2, 2 + length)
    .toUpperCase();

const formatUid = (uid) => {
  if (!uid) return '';

  // Match groups of 3 starting from the very beginning
  const groups = uid.match(/.{1,3}/g);

  // Join those groups with a dash
  return groups ? groups.join('-') : uid;
};

// Example: "B233290623" -> "B23-329-062-3"

const passportNumber = `P${randomInt(10, 99)}${randomString(5)}`;
const clientName = `عميل فحص مختبر${randomInt(100, 999)}`;

test('Lab adds sample to Receptionist-created client', async ({ page, playwright }) => {
  //  Read the saved storage file for the receptionist

  const token = getBearerToken('receptionist');
  const receptionistContext = await playwright.request.newContext({
    baseURL: apiBaseURL,
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`, // This will now be the long 'eyJhbGci...' string
      Accept: 'application/json',
    },
  });

  //  Create the client via API (happens in the background)
  const response = await receptionistContext.post('/api/client/', {
    data: {
      name: clientName,
      nationality: 'YE',
      passport_no: passportNumber,
      date_of_issue: '2023-01-01',
      place_of_issue: 'عدن',
      occupation_ref: 1,
    },
  });
  const client = await response.json();
  const clientId = client.id;

  //  Now use the standard 'page' (which is automatically the LAB user)
  await page.goto(`/client/detail/${clientId}/`);

  // Verify Lab can see the "Add Sample" button
  await expect(page.getByText('عينة دم جديدة')).toBeVisible();

  await page.getByRole('button', { name: 'عينة دم جديدة' }).click();

  // 4. VERIFY: Navigation to Height Form
  await expect(page).toHaveURL(new RegExp(`/client/height/${clientId}/`));

  // 5. FILL FORM: Enter Height
  const heightInput = page.locator('input[type="number"]');
  await heightInput.fill('175');

  // the promise is resolved when the button is enabled
  const saveResponsePromise = page.waitForResponse(
    (response) => response.url().includes('/api/sample/') && response.status() === 201
  );

  // 6. SUBMIT: Click Save (حفظ)
  // The button should now be enabled because isFormChanged is true
  const saveBtn = page.getByRole('button', { name: 'حفظ' });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();

  // --- 4. Extract the UID from the API result ---
  const saveResponse = await saveResponsePromise;
  const saveResult = await saveResponse.json();

  const bloodTestUid = saveResult.blood_test_uid;
  const formattedUid = formatUid(bloodTestUid);
  console.log(`UID: ${formattedUid}`);

  // --- 5. Verify Redirect and ID Match ---
  // The URL should now contain the UID
  await expect(page).toHaveURL(new RegExp(`/client/detail/${bloodTestUid}/examination-label/`));

  const idLocator = page.locator('p', { hasText: `ID: ${formattedUid}` });
  await expect(idLocator).toBeVisible();

  // Verification check: exact text match
  await expect(idLocator).toContainText(`ID: ${formattedUid}`);

  // 8. Verify the Print buttons are visible (d-print-none ensures they aren't printed, but they are in the DOM)
  await expect(page.getByRole('button', { name: 'طباعة' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'عودة' })).toBeVisible();

  // 9. Click Print
  await page.evaluate(() => {
    window.print = () => {
      console.log('Print triggered');
    };
  });
  await page.getByRole('button', { name: 'طباعة' }).click();

  // 10. Click Back
  await page.getByRole('button', { name: 'عودة' }).click();

  // Should take you back to the client detail page
  await expect(page).toHaveURL(`/client/detail/${clientId}/`);

  // test search for sample
  // --- 11. Navigate to Sample page and Search ---
  await page.goto('/sample/');

  // Locate the search input and fill it with the UID
  const searchInput = page.getByLabel('Search');
  await searchInput.fill(bloodTestUid);

  // Press Enter to execute the search
  await searchInput.press('Enter');

  await expect(page.locator('.spinner-border')).not.toBeVisible();

  const resultRow = page.locator('tr').filter({ hasText: bloodTestUid });
  await expect(resultRow).toContainText(`${bloodTestUid}`);

  await receptionistContext.dispose();
});
