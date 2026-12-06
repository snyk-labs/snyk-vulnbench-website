import { describe, expect, it } from "vitest";
import {
  isWebinarPromoActive,
  webinarPromo,
  webinarPromoBannerUrl,
} from "./webinar-promo";

describe("webinar promotion", () => {
  it("publishes the approved marketing copy and pop-up link verbatim", () => {
    expect(webinarPromo.eyebrow).toEqual([
      "Live webinar",
      "Tue, Dec 8",
      "10 AM ET",
    ]);
    expect(webinarPromo.headline).toBe("Do you still need SAST?");
    expect(webinarPromo.body).toBe(
      "We ran Snyk Code and 8 AI security setups against 108 real vulnerabilities. Join Liran Tal, Senior Director of Developer Relations, to see where each one misses and why using both caught 101.",
    );
    expect(webinarPromo.cta.label).toBe("Save my spot");
    expect(webinarPromo.cta.popupUrl).toBe(
      "https://go.snyk.io/snyk-in-30-sast-or-ai-agents.html?utm_campaign=site-pop-up&utm_medium=webpage&utm_source=snyk&utm_content=pop-up",
    );
  });

  it("attributes banner clicks separately from pop-up clicks", () => {
    const popup = new URL(webinarPromo.cta.popupUrl);
    const banner = new URL(webinarPromoBannerUrl);

    expect(banner.origin + banner.pathname).toBe(popup.origin + popup.pathname);
    expect(banner.searchParams.get("utm_content")).toBe("banner");
    for (const key of ["utm_campaign", "utm_medium", "utm_source"]) {
      expect(banner.searchParams.get(key)).toBe(popup.searchParams.get(key));
    }
  });

  it("is active until shortly after the webinar starts", () => {
    const start = Date.parse("2026-12-08T15:00:00Z");

    expect(webinarPromo.startsAt).toBe("2026-12-08T15:00:00Z");
    expect(isWebinarPromoActive(new Date("2026-12-06T09:00:00Z"))).toBe(true);
    expect(isWebinarPromoActive(new Date(start))).toBe(true);
    expect(isWebinarPromoActive(new Date(start + 29 * 60_000))).toBe(true);
    expect(isWebinarPromoActive(new Date(start + 30 * 60_000))).toBe(false);
    expect(isWebinarPromoActive(new Date("2026-12-09T09:00:00Z"))).toBe(false);
  });
});
