import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "demo.spec.ts",
  workers: 1,
  timeout: 30000,
  use: {
    baseURL:
      process.env.SHOWCASE_BASE_URL ??
      "http://127.0.0.1:4173/Wordwise-Showcase/",
    viewport: { width: 1440, height: 1000 },
    connectOptions: process.env.SHOWCASE_BROWSER_WS_ENDPOINT
      ? { wsEndpoint: process.env.SHOWCASE_BROWSER_WS_ENDPOINT }
      : undefined,
  },
  webServer: process.env.SHOWCASE_BASE_URL
    ? undefined
    : {
        command: "npm run preview",
        url: "http://127.0.0.1:4173/Wordwise-Showcase/",
        reuseExistingServer: !process.env.CI,
      },
});
