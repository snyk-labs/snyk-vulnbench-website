const popupUrl =
  "https://go.snyk.io/snyk-in-30-sast-or-ai-agents.html?utm_campaign=site-pop-up&utm_medium=webpage&utm_source=snyk&utm_content=pop-up";

const bannerUrl = new URL(popupUrl);
bannerUrl.searchParams.set("utm_content", "banner");

const startsAt = "2026-12-08T15:00:00Z";
const lateJoinWindowMs = 30 * 60_000;

export const webinarPromo = {
  id: "2026-12-08-do-you-still-need-sast",
  eyebrow: ["Live webinar", "Tue, Dec 8", "10 AM ET"],
  headline: "Do you still need SAST?",
  body: "We ran Snyk Code and 8 AI security setups against 108 real vulnerabilities. Join Liran Tal, Senior Director of Developer Relations, to see where each one misses and why using both caught 101.",
  cta: {
    label: "Save my spot",
    popupUrl,
  },
  startsAt,
  popupDelayMs: 5000,
  dismissalStorageKey: "vulnbench-webinar-promo-dismissed",
} as const;

export const webinarPromoBannerUrl = bannerUrl.toString();

export const webinarPromoEndsAt = new Date(
  Date.parse(startsAt) + lateJoinWindowMs,
).toISOString();

export function isWebinarPromoActive(now: Date): boolean {
  return now.getTime() < Date.parse(webinarPromoEndsAt);
}
