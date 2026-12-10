import { expect, test, type Page } from "@playwright/test";
import {
  isWebinarPromoActive,
  webinarPromo,
  webinarPromoBannerUrl,
} from "../../src/config/webinar-promo";

test.use({ storageState: { cookies: [], origins: [] } });

const dialogName = webinarPromo.headline;

async function openDialog(page: Page, path = "/") {
  await page.clock.install();
  await page.goto(path);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.clock.fastForward(webinarPromo.popupDelayMs + 100);
  const dialog = page.getByRole("dialog", { name: dialogName });
  await expect(dialog).toBeVisible();
  return dialog;
}

test.describe("when the webinar promotion is enabled", () => {
  test.skip(
    !isWebinarPromoActive(),
    "The webinar promotion is disabled, so the build omits it.",
  );

  test("shows the webinar banner with a tracked call to action on every page", async ({
    page,
  }) => {
    for (const path of ["/", "/releases/2.0", "/privacy"]) {
      await page.goto(path);

      const banner = page.getByRole("region", { name: "Webinar announcement" });
      await expect(banner).toBeVisible();
      await expect(banner).toContainText("On-demand webinar");
      await expect(banner.getByText(webinarPromo.headline)).toBeVisible();
      await expect(
        banner.getByRole("link", { name: webinarPromo.cta.label }),
      ).toHaveAttribute("href", webinarPromoBannerUrl);
    }
  });

  test("places the banner above the header without horizontal overflow at 320 pixels", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");

    const banner = await page
      .getByRole("region", { name: "Webinar announcement" })
      .boundingBox();
    const header = await page.locator(".site-header").boundingBox();
    expect(banner).not.toBeNull();
    expect(header).not.toBeNull();
    expect(banner!.y + banner!.height).toBeLessThanOrEqual(header!.y + 1);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("opens the pop-up after a short delay with the approved copy and link", async ({
    page,
  }) => {
    const dialog = await openDialog(page);

    await expect(
      dialog.getByRole("heading", { level: 2, name: dialogName }),
    ).toBeVisible();
    await expect(dialog).toContainText(webinarPromo.body);
    await expect(dialog).toContainText("On-demand webinar");
    await expect(
      dialog.getByRole("link", { name: webinarPromo.cta.label }),
    ).toHaveAttribute("href", webinarPromo.cta.popupUrl);
  });

  test("keeps keyboard focus inside the pop-up and closes it with Escape", async ({
    page,
  }) => {
    const dialog = await openDialog(page);

    await expect(
      dialog.getByRole("button", { name: /^Close/ }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      dialog.getByRole("link", { name: webinarPromo.cta.label }),
    ).toBeFocused();

    for (let presses = 0; presses < 6; presses += 1) {
      await page.keyboard.press("Tab");
      const focusEscapedDialog = await page.evaluate(() => {
        const active = document.activeElement;
        return (
          active !== null &&
          active !== document.body &&
          !active.closest("dialog")
        );
      });
      expect(focusEscapedDialog).toBe(false);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  for (const [name, dismiss] of [
    [
      "the close button",
      (page: Page) => page.getByRole("button", { name: /^Close/ }).click(),
    ],
    ["the Escape key", (page: Page) => page.keyboard.press("Escape")],
    ["the backdrop", (page: Page) => page.mouse.click(2, 2)],
  ] as const) {
    test(`stays dismissed after closing with ${name}`, async ({ page }) => {
      const dialog = await openDialog(page);

      await dismiss(page);
      await expect(dialog).toBeHidden();
      expect(
        await page.evaluate(
          (key) => localStorage.getItem(key),
          webinarPromo.dismissalStorageKey,
        ),
      ).toBe(webinarPromo.id);

      await page.goto("/methodology");
      await page.clock.fastForward(webinarPromo.popupDelayMs + 100);
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(
        page.getByRole("region", { name: "Webinar announcement" }),
      ).toBeVisible();
    });
  }

  test("remembers the pop-up call to action as dismissed", async ({ page }) => {
    const dialog = await openDialog(page);

    await page.route(webinarPromo.cta.popupUrl, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "ok" }),
    );
    await dialog.getByRole("link", { name: webinarPromo.cta.label }).click();
    await expect(page).toHaveURL(webinarPromo.cta.popupUrl);

    await page.goto("/");
    await page.clock.fastForward(webinarPromo.popupDelayMs + 100);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("fits a 320 pixel viewport when the pop-up is open", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const dialog = await openDialog(page);

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(568);
    await expect(
      dialog.getByRole("link", { name: webinarPromo.cta.label }),
    ).toBeInViewport();
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("keeps the banner and its link and never shows the pop-up", async ({
      page,
    }) => {
      await page.goto("/");

      await expect(
        page
          .getByRole("region", { name: "Webinar announcement" })
          .getByRole("link", { name: webinarPromo.cta.label }),
      ).toHaveAttribute("href", webinarPromoBannerUrl);
      await expect(page.locator("dialog")).toBeHidden();
    });
  });
});

test.describe("when the webinar promotion is disabled", () => {
  test.skip(
    isWebinarPromoActive(),
    "The webinar promotion is currently enabled.",
  );

  test("omits the webinar banner and pop-up from every page", async ({
    page,
  }) => {
    await page.clock.install();
    for (const path of ["/", "/releases/2.0", "/privacy"]) {
      await page.goto(path);
      await page.clock.fastForward(webinarPromo.popupDelayMs + 100);

      await expect(
        page.getByRole("region", { name: "Webinar announcement" }),
      ).toHaveCount(0);
      await expect(page.locator("[data-webinar-dialog]")).toHaveCount(0);
    }
  });
});
