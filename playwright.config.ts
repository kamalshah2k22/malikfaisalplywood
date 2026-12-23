import { defineConfig } from "@playwright/test";

// Tests the production build: run `npm run build` first, then `npm test`.
const port = 3123;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  use: { baseURL: `http://localhost:${port}`, channel: "chrome" },
  webServer: { command: `npx next start -p ${port}`, port, reuseExistingServer: false },
});
