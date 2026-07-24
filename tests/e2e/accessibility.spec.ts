import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const route of ["/", "/blog", "/contact"]) {
  test(`${route} has no WCAG A or AA accessibility violations`, async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("rajat-story-entered", "true");
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
