import { expect, test } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { apiBaseURL } from '../../../playwright.config';
import { getBearerToken } from '../utils/auth_helpers';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const randomString = (length) =>
  Math.random()
    .toString(36)
    .substring(2, 2 + length)
    .toUpperCase();

function formatIssuId(id) {
  return id.toString().replace(/(\d{3})(?=\d)/g, '$1-');
}

const filePath = path.resolve(__dirname, '../../fixtures/avatar.jpg');

// 2. Check if file exists before sending (optional but good for debugging)
if (!fs.existsSync(filePath)) {
  throw new Error(`File not found at ${filePath}`);
}

test('Doctor can issue AR and EN reports and verify links', async ({ page, playwright }) => {
  // creatinf the client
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
  const clientNameEn = `Test Client Doctor ${randomInt(100, 999)}`;
  const dob = '1990-01-01';
  const mobileNumber = `77${randomInt(1000000, 9999999)}`;
  const dateOfIssue = '2023-01-01';
  const letterDate = '2024-01-01';

  const clientRes = await receptionistContext.post('/api/client/', {
    multipart: {
      name: clientName,
      name_en: clientNameEn,
      nationality: 'YE',
      passport_no: passportNumber,
      date_of_issue: dateOfIssue,
      place_of_issue: 'عدن',
      occupation_ref: 1,
      office: 1,
      agent: 1,
      letter_no: 'LET-99',
      letter_date: letterDate,
      application_no: 'APP-2026-001',

      mobile: mobileNumber,
      dob: dob,
      photo: {
        name: 'avatar.jpg',
        mimeType: 'image/jpeg',
        buffer: fs.readFileSync(filePath),
      },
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

  // creating the medical test
  await page.goto(`/client/detail/${clientId}/`);

  const samplesTable = page.locator('.card', { hasText: 'عينات الدم' });
  await expect(samplesTable).toBeVisible();

  const actionBtn = samplesTable.locator(`#btn-${sampleUid}`);

  await actionBtn.click();
  await expect(page).toHaveURL(new RegExp(`/report/client/.*${sampleUid}`));

  const respiratoryCheckbox = page.locator('input[name="history_of_respiratory_diseases"]');
  await respiratoryCheckbox.check();
  await expect(respiratoryCheckbox).toBeChecked();

  const reportPromise = page.waitForResponse(
    (resp) => resp.url().includes('/api/report/') && resp.status() === 201
  );

  // Save the test
  const saveBtn = page.getByRole('button', { name: 'حفظ' });

  await saveBtn.click();

  const reportResponse = await reportPromise;
  const report = await reportResponse.json();

  await expect(page).toHaveURL(`/client/detail/${clientId}/`);

  const reportRow = page.locator(`#tr-${report.report_uid}`);
  await expect(reportRow).toBeVisible();

  // reportRow and reportUid are already defined from previous logic
  const dropdownBtn = reportRow.locator('.dropdown-toggle');

  // --- 1. Issue Arabic (AR) Report ---
  await dropdownBtn.click();

  const issueArPromise = page.waitForResponse(
    (resp) => resp.url().includes('/api/report-issue/') && resp.status() === 201
  );

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'إصدار تقرير (AR)' }).click();

  const issueArResponse = await issueArPromise;
  const { issue_uid: issueUid, random_pin: pin } = await issueArResponse.json();

  // Wait for the background process and re-open menu
  await page.waitForLoadState('networkidle');
  await dropdownBtn.click();

  const arReportLink = page.locator('a.dropdown-item').filter({ hasText: 'AR' });
  await expect(arReportLink).toBeVisible();

  // Promise to capture the new tab
  const newTabPagePromise = page.context().waitForEvent('page');

  // Click the link (which triggers target="_blank")
  await arReportLink.click();

  // Wait for the new tab to be created
  const newTab = await newTabPagePromise;
  await newTab.waitForLoadState();

  // Now verify the URL on the NEW TAB, not the original 'page'
  await expect(newTab).toHaveURL(/\/report\/issue\/.*\/.*\//);

  // --- VERIFY REPORT CONTENT ON THE NEW TAB ---

  // 1. Verify Patient Header (Data from Receptionist)
  await expect(newTab.locator('text=الاسم:')).toContainText(clientName);
  await expect(newTab.locator('text=رقم الجواز:')).toContainText(passportNumber);

  await expect(newTab.locator('text=تاريخ الميلاد:')).toContainText(dob);
  await expect(newTab.locator('text=تاريخ الفحص:')).toContainText(report.report_date);
  await expect(newTab.locator('text=الجنسية:')).toContainText('اليمن');
  await expect(newTab.locator('text=الحالة الاجتماعية:')).toContainText('عازب');
  await expect(newTab.locator('text=مكان إصدار الجواز:')).toContainText('عدن');
  await expect(newTab.locator('text=المهنة:')).toContainText('مشحم ومزيت مركبات');
  await expect(newTab.locator('text=تاريخ إصدار الجواز:')).toContainText(dateOfIssue);
  await expect(newTab.locator('text=رقم الطلب:')).toContainText('APP-2026-001');
  await expect(newTab.locator('text=اسم المكتب:')).toContainText('نسك');
  await expect(newTab.locator('text=رقم الخطاب:')).toContainText('LET-99');
  await expect(newTab.locator('text=تاريخ الخطاب:')).toContainText(letterDate);

  await expect(newTab.locator('article')).toContainText('تقرير طبي');

  // 2. Verify Identifiers
  await expect(newTab.locator('p', { hasText: 'ID:' })).toContainText(
    formatIssuId(issueUid.toString())
  );
  // The PIN variable we received in the URL should be here
  await expect(newTab.locator('p', { hasText: 'PIN:' })).toContainText(pin.toString());

  // 3. Verify Medical History (The Checkbox we clicked as Doctor)
  // Your template uses &#9745; (☑) if true, and &#9634; (☐) if false
  const historySection = newTab.locator('td', { hasText: '1.الحساسية والربو' });
  await expect(historySection).toContainText('☑'); // Checkmark symbol

  // 4. Verify Lab Data (The Height we set as Lab)
  const heightSection = newTab.locator('td', { hasText: 'سنتيمتر' });
  await expect(heightSection).toContainText(sample.height.toString());

  // 5. Verify Lab Results (Blood/Plasma)
  // We check for the Positive/Negative checkboxes (☑/☐)
  // By default, if not specified, it should likely be 'Negative' ☑
  const hivSection = newTab.locator('tr', { hasText: 'H.I.V' });
  await expect(hivSection.locator('td', { hasText: 'Negative' })).toContainText('☑');

  // 6. Verify Doctor's Signature
  // Check if the doctor's name appears at the bottom
  // Assuming the doctor's name is 'Doctor Test' (adjust based on your setup role)
  await expect(newTab.locator('article')).toContainText('دكتور');

  // 7. Verify QR Code is rendered
  const qrCode = newTab.locator('img#qrcode');

  // Ensure the image is visible
  await expect(qrCode).toBeVisible();

  // Extra check: Ensure the 'src' attribute starts with the Base64 data prefix
  // This proves the QR code was actually generated and isn't a broken image
  await expect(qrCode).toHaveAttribute('src', /^data:image\/png;base64,/);

  // Verify the height matches your template's hardcoded value
  await expect(qrCode).toHaveAttribute('height', '94.48');

  // 8. Safety check: Ensure the "Report Cancelled" warning is NOT visible
  const alertBox = newTab.locator('text=تنبيه: هذا التقرير ملغي');
  await expect(alertBox).not.toBeVisible();

  // Close the tab when finished
  await newTab.close();

  // --- 2. Issue English (EN) Report ---
  // Now you are back on the original 'page' (Client Detail)
  await dropdownBtn.click();

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'إصدار تقرير (EN)' }).click();

  await page.waitForLoadState('networkidle');
  await dropdownBtn.click();

  const enReportLink = page.locator('a.dropdown-item').filter({ hasText: 'EN' });

  // Repeat the new tab capture for EN
  const enTabPromise = page.context().waitForEvent('page');
  await enReportLink.click();
  const enTab = await enTabPromise;

  await expect(enTab).toHaveURL(/\/en\/report\/issue\/.*\/.*\//);
  await enTab.close();

  // Cleanup
  await receptionistContext.dispose();
  await labContext.dispose();
});
