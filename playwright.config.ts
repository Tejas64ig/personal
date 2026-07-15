import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright E2E configuration (Requirements 31.1–31.4).
 *
 * Runs the full-journey and memory-cycle specs across Chrome, Firefox, Safari
 * (WebKit), and Edge. Requires a provisioned environment: install browsers
 * with `npx playwright install`, and provide a test MongoDB/Cloudinary via the
 * usual environment variables before running `npm run test:e2e`.
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "edge", use: { ...devices["Desktop Edge"], channel: "msedge" } },
  ],
  // Start the app if a base URL isn't supplied externally.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "npm run start",
        url: "http://localhost:3000",
        timeout: 120_000,
        reuseExistingServer: !process.env.CI,
      },
});
