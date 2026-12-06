import { test, expect } from "@playwright/test";

test.describe("Test group", () => {
  test("seed - SauceDemo login page loads", async ({ page }) => {
    await page.goto("https://www.saucedemo.com");

    await expect(page.locator('[data-test="username"]')).toBeVisible();

    await expect(page.locator('[data-test="password"]')).toBeVisible();
  });
});
