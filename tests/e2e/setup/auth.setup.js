import { test as setup } from '@playwright/test';

import { loginAndSaveState } from '../utils/auth_helpers';

setup('authenticate as receptionist', async ({ page }) => {
  await loginAndSaveState(page, {
    username: 'rec_test',
    password: '12345678Ro',
    otpSecret: 'P6ZD4UUNTOQYWKRRG2FEW4SEJV6BHG3A',
    storagePath: 'playwright/.auth/receptionist.json',
  });
});

setup('authenticate as doctor', async ({ page }) => {
  await loginAndSaveState(page, {
    username: 'doc_test',
    password: '12345678Ro',
    otpSecret: '3AK7B3KRUIETUBZL5BBMQNVW4GZPVL5D',
    storagePath: 'playwright/.auth/doctor.json',
  });
});

setup('authenticate as lab', async ({ page }) => {
  await loginAndSaveState(page, {
    username: 'lab_test',
    password: '12345678Ro',
    otpSecret: 'EMSUFXFTQB6KYFFOUMTPBCZYUG2EB67E',
    storagePath: 'playwright/.auth/lab.json',
  });
});

setup('authenticate as admin', async ({ page }) => {
  await loginAndSaveState(page, {
    username: 'admin_test',
    password: '12345678Ro',
    otpSecret: '4C2NTTNJNN4L2TSAEVOVCT4EZVQE2PXI',
    storagePath: 'playwright/.auth/admin.json',
  });
});
