import { expect } from '@playwright/test';
import fs from 'fs';
import * as OTPAuth from 'otpauth';

import config from '../../../playwright.config';

export async function loginAndSaveState(page, { username, password, otpSecret, storagePath }) {
  // 1. Navigate to login
  await page.goto('/login/');

  // 2. Credentials
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');

  // 3. Handle OTP
  let totp = new OTPAuth.TOTP({
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: otpSecret,
  });

  const token = totp.generate();
  await page.fill('input[name="otp"]', token);
  await page.click('button[type="submit"]');

  // 4. Verify & Save
  await expect(page).toHaveURL('/');
  await page.context().storageState({ path: storagePath });
}

export function getBearerToken(role) {
  const authPath = `playwright/.auth/${role}.json`;
  const storage = JSON.parse(fs.readFileSync(authPath, 'utf-8'));

  // 1. Navigate to the localStorage of your origin
  const origin = storage.origins.find((o) => o.origin === config.use?.baseURL);
  if (!origin) return null;

  // 2. Find the specific key 'saber-app-auth'
  const authEntry = origin.localStorage.find((item) => item.name === 'saber-app-auth');
  if (!authEntry) return null;

  // 3. The value is a stringified JSON, so we parse it
  const authData = JSON.parse(authEntry.value);

  // 4. Return the actual JWT token
  return authData.token;
}
