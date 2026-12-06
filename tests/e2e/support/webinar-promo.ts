import { webinarPromo } from "../../../src/config/webinar-promo";

export function dismissedWebinarPromoStorageState(baseURL: string) {
  return {
    cookies: [],
    origins: [
      {
        origin: new URL(baseURL).origin,
        localStorage: [
          {
            name: webinarPromo.dismissalStorageKey,
            value: webinarPromo.id,
          },
        ],
      },
    ],
  };
}
