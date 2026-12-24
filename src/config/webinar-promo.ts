const popupUrl =
  "https://go.snyk.io/snyk-in-30-sast-or-ai-agents.html?utm_campaign=site-pop-up&utm_medium=webpage&utm_source=snyk&utm_content=pop-up";

const bannerUrl = new URL(popupUrl);
bannerUrl.searchParams.set("utm_content", "banner");

export const webinarPromo = {
  enabled: false,
  id: "2026-12-08-do-you-still-need-sast",
  eyebrow: ["On-demand webinar"],
  headline: "Do you still need SAST?",
  body: "We ran Snyk Code and 8 AI security setups against 108 real vulnerabilities. Watch Liran Tal, Senior Director of Developer Relations, show where each one misses and why using both caught 101.",
  cta: {
    label: "Watch on-demand",
    popupUrl,
  },
  popupDelayMs: 5000,
  dismissalStorageKey: "vulnbench-webinar-promo-dismissed",
} as const;

export const webinarPromoBannerUrl = bannerUrl.toString();

export function isWebinarPromoActive(): boolean {
  return webinarPromo.enabled;
}
