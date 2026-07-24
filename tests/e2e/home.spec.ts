import { expect, test } from "@playwright/test";

const skipIntro = () => {
  window.sessionStorage.setItem("rajat-story-entered", "true");
};

test("materializes the avatar and remembers studio entry", async ({ page }) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", {
    name: /Rajat Lakhina/i,
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/Character materialized/i)).toBeVisible();
  await dialog
    .getByRole("button", { name: /enter command studio/i })
    .click();
  await expect(dialog).toBeHidden();
  await page.reload();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test.describe("entered story", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(skipIntro);
  });

  test("presents the portfolio, current projects, and updated CV", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Rajat Lakhina/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Rajat Lakhina/i }),
    ).toBeVisible();
    await expect(page.getByText(/Senior Consultant · iOS Systems/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /2026 projects/i }),
    ).toBeVisible();

    const projectLinks = page.locator(
      'a[aria-label^="Open "][aria-label$=" on GitHub"]',
    );
    await expect(projectLinks.first()).toBeVisible();
    expect(await projectLinks.count()).toBeGreaterThanOrEqual(6);
    await expect(projectLinks.first()).toHaveAttribute(
      "href",
      /github\.com\/rajatslakhina\//,
    );

    const resumeResponse = await page.request.get("/resume.pdf");
    expect(resumeResponse.ok()).toBe(true);
    expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");
    expect((await resumeResponse.body()).byteLength).toBeGreaterThan(20_000);
  });

  test("keeps the experience cinematic without game telemetry", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("complementary", { name: /live world telemetry/i }),
    ).toHaveCount(0);
    await expect(page.getByText(/mission intel/i)).toHaveCount(0);
    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#expertise")).toBeVisible();
  });

  test("uses cohesive cinematic scenes for experience and current work", async ({
    page,
  }) => {
    await page.goto("/");

    const experience = page.locator("#experience");
    await experience.scrollIntoViewIfNeeded();
    await expect(
      experience.getByRole("heading", { name: /shape products from code to team/i }),
    ).toBeVisible();
    await expect(experience.locator('img[src*="systems-observatory"]')).toHaveCount(1);

    const work = page.locator("#work");
    await work.scrollIntoViewIfNeeded();
    await expect(
      work.getByRole("heading", { name: /leave the notebook/i }),
    ).toBeVisible();
    await expect(work.locator('img[src*="idea-library"]')).toHaveCount(1);
  });

  test("turns disconnected legacy pages into story waypoints", async ({
    page,
  }) => {
    for (const [route, chapter] of [
      ["/about", "about"],
      ["/education", "about"],
      ["/experience", "experience"],
      ["/projects", "work"],
      ["/skills", "expertise"],
    ]) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(`/#${chapter}$`));
      await expect(page.locator(`#${chapter}`)).toBeVisible();
    }
  });

  test("ships strict browser security headers", async ({ page }) => {
    const response = await page.goto("/");
    const headers = response?.headers() ?? {};

    expect(headers["content-security-policy"]).toContain("strict-dynamic");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["permissions-policy"]).toContain("camera=()");
  });

  test("has no horizontal overflow at mobile, tablet, or desktop widths", async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  });
});
