import { expect, test } from '@playwright/test';

import { apiBaseURL } from '../../../playwright.config';
import { getBearerToken } from '../utils/auth_helpers';

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const randomString = (length) =>
  Math.random()
    .toString(36)
    .substring(2, 2 + length)
    .toUpperCase();

test('Full Workflow: Doctor initiates medical test from Lab sample', async ({
  page,
  playwright,
}) => {
  // --- STEP 1: Receptionist Creates Client (API) ---
  const token = getBearerToken('receptionist');
  const receptionistContext = await playwright.request.newContext({
    baseURL: apiBaseURL,
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`, // This will now be the long 'eyJhbGci...' string
      Accept: 'application/json',
    },
  });

  const passportNumber = `P${randomInt(10, 99)}${randomString(5)}`;
  const clientName = `عميل فحص طبيب ${randomInt(100, 999)}`;

  const clientRes = await receptionistContext.post('/api/client/', {
    data: {
      name: clientName,
      nationality: 'YE',
      passport_no: passportNumber,
      date_of_issue: '2023-01-01',
      place_of_issue: 'عدن',
      occupation_ref: 1,
    },
  });

  const client = await clientRes.json();
  const clientId = client.id;

  // --- STEP 2: Lab Adds Sample (API) ---
  const labToken = getBearerToken('lab');
  const labContext = await playwright.request.newContext({
    baseURL: apiBaseURL,
    extraHTTPHeaders: {
      Authorization: `Bearer ${labToken}`,
      Accept: 'application/json',
    },
  });

  const sampleRes = await labContext.post('/api/sample/', {
    data: {
      client: clientId,
      height: 170,
      // Include any other required fields for your Sample model
    },
  });
  const sample = await sampleRes.json();
  const sampleUid = sample.blood_test_uid; // This is the UID used in the button ID

  // --- STEP 3: Doctor UI Test ---
  // The 'page' is already logged in as Doctor via project config
  await page.goto(`/client/detail/${clientId}/`);

  // 1. Locate the Blood Samples table
  const samplesTable = page.locator('.card', { hasText: 'عينات الدم' });
  await expect(samplesTable).toBeVisible();

  // 2. Find the specific button with the dynamic ID: btn-(uid)
  // Your template likely renders: <button :id="'btn-' + sample.id">
  const actionBtn = samplesTable.locator(`#btn-${sampleUid}`);

  // 3. Ensure the button is visible and click it
  await expect(actionBtn).toBeVisible();
  await actionBtn.click();

  // 4. Verify navigation to the medical test/report creation page
  // Adjust this URL pattern to match your Doctor's "Add Report" view
  await expect(page).toHaveURL(new RegExp(`/report/client/.*${sampleUid}`));

  // --- 3. MEDICAL REPORT FORM ---
  // A. Verify the hidden/read-only UID input has the correct sample UID
  const uidInput = page.locator('input[name="height_blood_sample_uid"]');
  await expect(uidInput).toHaveValue(sampleUid.toString());

  // B. Fill the Medical History (Checkbox)
  const respiratoryCheckbox = page.locator('input[name="history_of_respiratory_diseases"]');
  await respiratoryCheckbox.check();
  await expect(respiratoryCheckbox).toBeChecked();

  // C. Intercept the Report Creation Response to get the Report UID
  const reportPromise = page.waitForResponse(
    (resp) => resp.url().includes('/api/report/') && resp.status() === 201
  );

  // D. Save the medicaltest
  const saveBtn = page.getByRole('button', { name: 'حفظ' });

  // Ensure button is NOT disabled at the start
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();

  const reportResponse = await reportPromise;
  const { report_uid: reportUid } = await reportResponse.json();

  // --- 4. VERIFICATION: Client Detail Page ---
  // Ensure we are redirected back
  await expect(page).toHaveURL(`/client/detail/${clientId}/`);

  // Locate the specific row by the dynamic Report UID: id="tr-(report uid)"
  const reportRow = page.locator(`#tr-${reportUid}`);
  await expect(reportRow).toBeVisible();

  // Verify the row content (Success status and the sample code reference)
  await expect(reportRow.locator('.status-dot')).toHaveClass(/bg-success/);
  // Your HTML shows the sample code (B732...) inside <code> tags
  await expect(reportRow.locator('code')).toBeVisible();

  const editBtn = reportRow.getByRole('button', { name: 'تعديل', exact: true });
  await editBtn.click();

  // A. Verify navigation to the edit page
  await expect(page).toHaveURL(`/report/${reportUid}/`);

  // B. Verify the checkbox is still checked (True)
  const respiratoryCheckboxEdit = page.locator('input[name="history_of_respiratory_diseases"]');
  await expect(respiratoryCheckboxEdit).toBeChecked();

  // C. Test the Cancel/Back functionality
  // Your HTML: <a href="#" onclick="history.back()" class="btn">إلغاء</a>
  const cancelBtn = page.getByRole('link', { name: 'إلغاء' });
  await cancelBtn.click();

  // D. Verify we are safely back at the client detail page
  await expect(page).toHaveURL(`/client/detail/${clientId}/`);

  // Final check: Ensure the report is still there
  await expect(page.locator(`#tr-${reportUid}`)).toBeVisible();

  // Navigate to Test report page and Search ---
  await page.goto('/report/');

  // Locate the search input and fill it with the UID
  const searchInput = page.getByLabel('Search');
  await searchInput.fill(reportUid);

  // Press Enter to execute the search
  await searchInput.press('Enter');

  await expect(page.locator('.spinner-border')).not.toBeVisible();

  const resultRow = page.locator('tr').filter({ hasText: reportUid });
  await expect(resultRow).toContainText(`${reportUid}`);

  await receptionistContext.dispose();
  // Cleanup
  await receptionistContext.dispose();
  await labContext.dispose();
});
