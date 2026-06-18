import { test, expect } from "@playwright/test";

// Slow 3G profile (Chrome DevTools defaults)
const SLOW_3G = {
  offline: false,
  downloadThroughput: (500 * 1024) / 8, // 500 kbps
  uploadThroughput: (500 * 1024) / 8,
  latency: 400,
};

test.describe("Image skeleton placeholder on Slow 3G", () => {
  test("renders pulse skeleton before images load", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "CDP throttling requires Chromium");

    const client = await page.context().newCDPSession(page);
    await client.send("Network.enable");
    await client.send("Network.emulateNetworkConditions", SLOW_3G);

    await page.goto("/", { waitUntil: "commit" });

    // Scroll to Soluções to trigger lazy-loaded images
    await page.locator("#solucoes").scrollIntoViewIfNeeded();

    // Skeleton: absolute inset-0 bg-muted with animate-pulse, inside a Soluções card
    const skeleton = page
      .locator("#solucoes .animate-pulse.bg-muted")
      .first();

    await expect(skeleton).toBeVisible({ timeout: 5_000 });

    // Eventually the image loads and skeleton disappears
    await expect(skeleton).toBeHidden({ timeout: 30_000 });
  });
});