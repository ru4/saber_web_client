import { test } from '@playwright/test';

import { createTestClient, createTestPartialClient } from '../utils/client_helpers';

test('Full Client Creation Flow', async ({ page }) => {
  await createTestClient(page);
});

test('Partial Client Creation Flow', async ({ page }) => {
  await createTestPartialClient(page);
});
