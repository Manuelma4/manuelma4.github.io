// End-to-end checks of the desktop: npm test (PW_CHANNEL=msedge uses the installed Edge).
const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "tests",
  timeout: 60000,
  workers: process.env.CI ? 2 : 4,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: "http://localhost:4173", channel: process.env.PW_CHANNEL || undefined, trace: "retain-on-failure" },
  webServer: { command: "node tools/serve.js 4173", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
});
