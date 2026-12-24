import { expect, test } from "@playwright/test";

const deckPath = "/decks/how-vulnbench-works/index.html";

test("steps through the embedded deck without moving the page", async ({ page }) => {
  await page.goto("/");
  const pageUrl = page.url();
  const section = page.locator("#how-it-works");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading", { name: "How VulnBench works" })).toBeVisible();

  const deck = page.frameLocator("[data-deck-frame]");
  const narration = deck.locator("#ln");
  await expect(narration).toContainText("against the same answer key");
  await deck.getByRole("button", { name: "Next step" }).click();
  await expect(narration).toContainText("20 applications in four languages");

  await page.keyboard.press("ArrowRight");
  await expect(narration).toContainText("already contained known vulnerabilities");
  await deck.getByRole("button", { name: "Back one step" }).click();
  await expect(narration).toContainText("20 applications in four languages");

  expect(page.url()).toBe(pageUrl);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBe(true);
});

test("presents the deck full screen and hands it the keyboard", async ({ page }) => {
  await page.goto("/");
  const present = page.getByRole("button", { name: "Present full screen" });
  await present.click();
  await expect
    .poll(() => page.evaluate(() => document.fullscreenElement?.tagName))
    .toBe("IFRAME");
  const narration = page.frameLocator("[data-deck-frame]").locator("#ln");
  await expect(narration).toContainText("against the same answer key");
  await page.keyboard.press("ArrowRight");
  await expect(narration).toContainText("20 applications in four languages");
});

test("requests nothing from other origins", async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(baseURL ?? "")) external.push(request.url());
  });
  await page.goto(deckPath, { waitUntil: "networkidle" });
  await expect(page.locator("#title")).toHaveText("The test applications");
  expect(external).toEqual([]);
});

test("explains itself and links the results without JavaScript", async ({ baseURL, browser }) => {
  const context = await browser.newContext({ baseURL: baseURL ?? "", javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(deckPath);
  await expect(page.getByRole("link", { name: "Snyk VulnBench 2.0" })).toHaveAttribute(
    "href",
    "/releases/2.0",
  );
  await expect(page.locator("#stage")).toBeHidden();
  await context.close();
});
