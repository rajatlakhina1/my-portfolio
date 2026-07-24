import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.sessionStorage.setItem("rajat-story-entered", "true");
  });
});

test("makes current Medium writing readable inside the site", async ({ page }) => {
  await page.goto("/blog");

  await expect(
    page.getByRole("heading", { level: 1, name: /notes on the work/i }),
  ).toBeVisible();

  const articleLinks = page.locator('a[aria-label^="Read "]');
  expect(await articleLinks.count()).toBeGreaterThanOrEqual(5);
  await articleLinks.first().click();
  await expect(page).toHaveURL(/\/articles\//, { timeout: 20_000 });

  await expect(page.locator("article h1")).toBeVisible({ timeout: 20_000 });
  await expect(page.locator(".medium-content")).toContainText(/\S{20,}/);
  await expect(
    page.getByRole("link", { name: /open original article/i }),
  ).toHaveAttribute("href", /^https:\/\/medium\.com\//);
});

test("loads without uncaught JavaScript errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/blog");
  await page.waitForLoadState("networkidle");

  expect(errors).toEqual([]);
});
