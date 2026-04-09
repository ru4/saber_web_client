import { expect, test } from '@playwright/test';

import { createTestClient } from '../utils/client_helpers';

test('Add an internal note to a client', async ({ page }) => {
  // 1. Setup: Create a client and go to their detail page
  const { id } = await createTestClient(page);
  await page.goto(`/client/detail/${id}/`);

  // 2. Locate the Internal Notes card
  const notesCard = page.locator('.card', { hasText: 'الملاحظات الداخلية' });
  await expect(notesCard).toBeVisible();

  // 3. Click "New Note" (ملاحظة جديدة)
  await notesCard.getByRole('link', { name: 'ملاحظة جديدة' }).click();

  // 4. Interact with the Modal
  const modal = page.locator('#internalNoteForm');
  await expect(modal).toBeVisible();

  const noteText = `This is a test internal note at ${new Date().toISOString()}`;

  // Target the textarea by its ID from your code
  await modal.locator('#internalNoteText').fill(noteText);

  // 5. Submit the form
  await modal.getByRole('button', { name: 'حفظ الملاحظة' }).click();

  // 6. Verification
  // Check for the success toast message
  await expect(page.getByText('تم اضافة ملاحظة جديدة')).toBeVisible();

  // Ensure the modal closed
  await expect(modal).not.toBeVisible();

  // 7. Verify the note appears in the "Active" (النشطة) list
  const activeList = notesCard.locator('.list-group', { hasText: 'النشطة' });
  await expect(activeList.getByText(noteText)).toBeVisible();
});

test('Should show validation error when internal note is empty', async ({ page }) => {
  const { id } = await createTestClient(page);
  await page.goto(`/client/detail/${id}/`);

  const notesCard = page.locator('.card', { hasText: 'الملاحظات الداخلية' });
  await notesCard.getByRole('link', { name: 'ملاحظة جديدة' }).click();

  // Try to submit without filling the note
  const modal = page.locator('#internalNoteForm');
  await modal.getByRole('button', { name: 'حفظ الملاحظة' }).click();

  // Check for the invalid-feedback class and error message
  // (Assuming your backend returns a "this field is required" error)
  const errorMessage = modal.locator('.invalid-feedback');
  await expect(errorMessage).toBeVisible();
  await expect(modal.locator('#internalNoteText')).toHaveClass(/is-invalid/);
});

test('Toggle internal note status from Active to Finished and back', async ({ page }) => {
  // 1. Setup: Create client and add a fresh note
  const { id } = await createTestClient(page);
  await page.goto(`/client/detail/${id}/`);

  await page.addStyleTag({
    content: '* { transition: none !important; animation: none !important; }',
  });

  const noteText = `Toggle Test Note ${Math.random().toString(36).substring(7)}`;

  // Add the note first
  await page.getByRole('link', { name: 'ملاحظة جديدة' }).click();
  await page.locator('#internalNoteText').fill(noteText);
  await page.getByRole('button', { name: 'حفظ الملاحظة' }).click();

  // 2. Identify the Note Row inside the "Active" section
  const notesCard = page.locator('.card', { hasText: 'الملاحظات الداخلية' });
  const activeSection = notesCard.locator('#active-notes');
  const finishedSection = notesCard.locator('#finished-notes');

  const noteRow = activeSection.locator('.list-group-item', { hasText: noteText });
  await expect(noteRow).toBeVisible();

  // 3. ACTION: Click the "Finish" button (Checkmark icon)
  // We use the title attribute "إنهاء الملاحظة" from your Vue template
  await noteRow.getByRole('button', { name: 'إنهاء الملاحظة' }).click();

  // 4. VERIFY: Note moves to Finished section
  await expect(page.getByText('تم انهاء الملاحظة')).toBeVisible();
  await expect(activeSection.getByText(noteText)).toHaveCount(0);
  const finishedNoteRow = finishedSection.locator('.list-group-item', { hasText: noteText });
  await expect(finishedNoteRow).toBeVisible();

  // Verify the style changed (text-decoration-line-through)
  await expect(finishedNoteRow.locator('.text-body')).toHaveClass(/text-decoration-line-through/);

  // 5. ACTION: Toggle it back to Active (Warning/Alert icon)
  await finishedNoteRow.getByRole('button', { name: 'إعادة تنشيط' }).click();

  // 6. VERIFY: Note moves back to Active section
  await expect(page.getByText('تم تنشيط الملاحظة')).toBeVisible();
  await expect(activeSection.getByText(noteText)).toBeVisible();
  await expect(finishedSection.getByText(noteText)).toHaveCount(0);
});
