import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import {
  isWebinarPromoActive,
  webinarPromo,
} from "../../src/config/webinar-promo";
import { prepareTheme } from "./support/theme";

test.skip(
  !isWebinarPromoActive(new Date()),
  "The webinar promotion has ended, so the build no longer renders it.",
);

for (const colorMode of ["light", "dark"] as const) {
  test(`webinar banner and pop-up have no detectable WCAG violations in Snyk 2026 ${colorMode} mode`, async ({
    page,
  }) => {
    await prepareTheme(page, colorMode, colorMode);
    await page.addInitScript(
      (key) => localStorage.removeItem(key),
      webinarPromo.dismissalStorageKey,
    );
    await page.clock.install();
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute(
      "data-design-theme",
      "snyk-2026",
    );
    await expect(
      page.getByRole("region", { name: "Webinar announcement" }),
    ).toBeVisible();

    const bannerResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(bannerResults.violations).toEqual([]);

    await page.clock.fastForward(webinarPromo.popupDelayMs + 100);
    const dialog = page.getByRole("dialog", { name: webinarPromo.headline });
    await expect(dialog).toBeVisible();

    const dialogResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(dialogResults.violations).toEqual([]);
  });
}
