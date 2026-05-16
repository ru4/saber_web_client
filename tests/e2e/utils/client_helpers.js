// tests/utils/client-helpers.js
import { expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

// Recreate __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Random Data Generation ---
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const randomString = (length) =>
  Math.random()
    .toString(36)
    .substring(2, 2 + length)
    .toUpperCase();

export async function createTestClient(page) {
  await page.goto('/client/add'); // Adjust to your actual route name

  // --- Random Data Generation ---
  const clientName = `عميل فحص ${randomInt(100, 999)}`;
  const clientNameEn = `Test Client ${randomInt(100, 999)}`;
  const passportNumber = `P${randomInt(10, 99)}${randomString(5)}`;
  const mobileNumber = `77${randomInt(1000000, 9999999)}`;

  await expect(page.getByRole('heading', { name: 'إضافة عميل جديد' })).toBeVisible();

  // --- Office Details Section ---
  await page.getByPlaceholder('رقم الطلب').fill('APP-2026-001');
  await page.getByPlaceholder('رقم الخطاب').fill('LET-99');

  // Date inputs usually require YYYY-MM-DD format
  await page.locator('input[type="date"]').nth(0).fill('2026-04-05');

  // Vue3-Select for Office
  const officeContainer = page.locator('div:has(> label:text("اسم المكتب"))');
  await officeContainer.locator('.vs__search').fill('وكالة الرماح');
  await page.getByRole('option').filter({ hasText: 'وكالة الرماح' }).click();

  // Vue3-Select for Agent
  const agentContainer = page.locator('div:has(> label:text("اسم المندوب"))');
  await agentContainer.locator('.vs__search').fill('مكتب الطموح');
  await page.getByRole('option').filter({ hasText: 'مكتب الطموح' }).click();

  await page.fill('textarea', 'هذه ملاحظات تجريبية للنظام');

  // Basic Info
  await page.getByPlaceholder('الأسم').fill(clientName);
  await page.getByPlaceholder('Name in English').fill(clientNameEn);
  await page.locator('input[type="date"]').nth(1).fill('1990-01-01'); // DOB

  // Native Selects
  await page.selectOption('select:near(:text("الحالة الاجتماعية"))', { label: 'متزوج' });
  await page.selectOption('select:near(:text("الجنسية"))', { value: 'YE' });

  // Vue3-Select for Occupation
  const occContainer = page.locator('div:has(> label:text("المهنة"))');
  await occContainer.locator('.vs__search').fill('طالب');
  await page.getByRole('option').filter({ hasText: 'طالب' }).click();

  await page.locator('input[name="mobile"]').fill(mobileNumber);

  // --- Image Uploads ---
  const personalPhotoContainer = page.locator('fieldset', { hasText: 'الصورة الشخصية للعميل' });
  await personalPhotoContainer
    .locator('input[type="file"]')
    .setInputFiles(path.resolve(__dirname, '../../fixtures/avatar.jpg'));

  // --- Passport Section ---
  await page.getByPlaceholder('رقم الجواز').fill(passportNumber);
  await page.selectOption('select:near(:text("مكان الإصدار"))', 'other');
  await page.getByPlaceholder('ادخل مكان الاصدار ...').fill('اخر');
  await page.locator('input[type="date"]').nth(2).fill('2024-01-01'); // Issue Date

  // Second Image Upload (Passport)
  const passportPhotoContainer = page.locator('fieldset', { hasText: 'صورة الجواز' });
  await passportPhotoContainer
    .locator('input[type="file"]')
    .setInputFiles(path.resolve(__dirname, '../../fixtures/passport.jpg'));

  // --- WAIT FOR BOTH UPLOADS INDIVIDUALLY ---
  // Look for the loading text only inside its respective fieldset container
  await personalPhotoContainer.getByText('جاري الرفع...').waitFor({ state: 'detached' });
  await passportPhotoContainer.getByText('جاري الرفع...').waitFor({ state: 'detached' });

  // --- Promises Section ---
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().includes('/api/client/') &&
      response.request().method() === 'POST' &&
      response.status() === 201 // or 200, depending on your backend
  );

  // --- Submission ---
  const saveBtn = page.getByRole('button', { name: 'حفظ' });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();

  // Wait for the response and parse it
  const response = await responsePromise;
  const responseData = await response.json();

  // --- Verification ---
  // Check if we redirected to the detail page (as per your onSaveSuccess)
  await expect(page).toHaveURL(/\/client\/.*?\d+\/$/);

  // Check for the success notification
  await expect(page.getByText('تمت اضافة عميل جديد')).toBeVisible();
  console.log('Client added successfully with ID:', responseData.id);
  return { id: responseData.id, name: clientName, passport: passportNumber }; // or responseData.id;
}

export async function createTestPartialClient(page) {
  await page.goto('/client/add'); // Adjust to your actual route name

  // --- Random Data Generation ---
  const clientName = `عميل فحص ${randomInt(100, 999)}`;
  const passportNumber = `P${randomInt(10, 99)}${randomString(5)}`;

  await expect(page.getByRole('heading', { name: 'إضافة عميل جديد' })).toBeVisible();

  // Basic Info
  await page.getByPlaceholder('الأسم').fill(clientName);

  // Vue3-Select for Occupation
  const occContainer = page.locator('div:has(> label:text("المهنة"))');
  await occContainer.locator('.vs__search').fill('طالب');
  await page.getByRole('option').filter({ hasText: 'طالب' }).click();

  // --- Passport Section ---
  await page.getByPlaceholder('رقم الجواز').fill(passportNumber);

  await page.locator('input[type="date"]').nth(2).fill('2024-01-01'); // Issue Date

  // --- Promises Section ---
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().includes('/api/client/') &&
      response.request().method() === 'POST' &&
      response.status() === 201 // or 200, depending on your backend
  );

  // --- Submission ---
  const saveBtn = page.getByRole('button', { name: 'حفظ' });
  await expect(saveBtn).toBeEnabled();
  await saveBtn.click();

  // Wait for the response and parse it
  const response = await responsePromise;
  const responseData = await response.json();

  // --- Verification ---
  // Check if we redirected to the detail page (as per your onSaveSuccess)
  await expect(page).toHaveURL(/\/client\/.*?\d+\/$/);

  // Check for the success notification
  await expect(page.getByText('تمت اضافة عميل جديد')).toBeVisible();
  console.log('Partial Client added successfully with ID:', responseData.id);
  return { id: responseData.id, name: clientName, passport: passportNumber }; // or responseData.id;
}
