import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.sessionStorage.setItem("rajat-story-entered", "true");
  });
});

test("provides labelled contact fields and verified direct channels", async ({
  page,
}) => {
  await page.goto("/contact");

  await expect(page.getByLabel("Name *")).toBeVisible();
  await expect(page.getByLabel("Email *")).toBeVisible();
  await expect(page.getByLabel("Message *")).toBeVisible();
  await expect(page.getByRole("link", { name: /chat on whatsapp/i })).toHaveAttribute(
    "href",
    "https://wa.me/919499109991",
  );
  await expect(page.getByText("+91-9499109991")).toBeVisible();
});

test("shows a success state after a valid submission", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    }),
  );
  await page.goto("/contact");

  await page.getByLabel("Name *").fill("Test User");
  await page.getByLabel("Email *").fill("test@example.com");
  await page.getByLabel("Message *").fill("This is a test message");
  await page.getByRole("button", { name: /send message/i }).click();

  await expect(page.getByRole("status")).toContainText(/message sent/i);
});
