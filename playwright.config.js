import { defineConfig } from '@playwright/test';

export const apiBaseURL = 'http://dev.sabertests.com:8000';
// export const apiBaseURL = 'http://localhost:8000';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    // Matches your server.port: 5173
    baseURL: 'http://dev.sabertests.com:8080',
    // baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },

  projects: [
    // The Global Setup Project
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },

    {
      name: 'receptionist',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/receptionist.json',
      },

      testMatch: [/tests\/e2e\/[^/]+\.spec\.js/, /tests\/e2e\/receptionist\/.*\.spec\.js/],
    },
    {
      name: 'lab',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/lab.json',
      },
      testMatch: [/tests\/e2e\/[^/]+\.spec\.js/, /tests\/e2e\/lab\/.*\.spec\.js/],
    },

    {
      name: 'doctor',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/doctor.json',
      },
      testMatch: [/tests\/e2e\/[^/]+\.spec\.js/, /tests\/e2e\/doctor\/.*\.spec\.js/],
    },
    {
      name: 'admin',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/admin.json',
      },
      testMatch: [/tests\/e2e\/[^/]+\.spec\.js/, /tests\/e2e\/admin\/.*\.spec\.js/],
    },
  ],

  // This ensures your Vite dev server starts automatically
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
