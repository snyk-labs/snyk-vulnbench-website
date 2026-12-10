import { describe, expect, it } from "vitest";
import {
  isWebinarPromoActive,
  webinarPromo,
  webinarPromoBannerUrl,
} from "./webinar-promo";

describe("webinar promotion", () => {
  it("publishes the approved on-demand marketing copy and pop-up link verbatim", () => {
    expect(webinarPromo.eyebrow).toEqual(["On-demand webinar"]);
    expect(webinarPromo.headline).toBe("Do you still need SAST?");
    expect(webinarPromo.body).toBe(
      "We ran Snyk Code and 8 AI security setups against 108 real vulnerabilities. Watch Liran Tal, Senior Director of Developer Relations, show where each one misses and why using both caught 101.",
    );
    expect(webinarPromo.cta.label).toBe("Watch on-demand");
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

  it("is disabled via the webinar promo feature flag", () => {
    expect(webinarPromo.enabled).toBe(false);
    expect(isWebinarPromoActive()).toBe(false);
  });
});
