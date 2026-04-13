import { mapDrawResponseToCoupon } from "./map-state";
import type { SvenskaSpelCoupon } from "./types";
import { SVENSKA_SPEL_API_URLS, type TipsProductSlug } from "./urls";

const TIMEOUT_MS = 5_000;

/**
 * Fetch the current coupon from Svenska Spel's public JSON draw API.
 * Tries each fallback URL in order until one succeeds.
 */
export async function fetchSvenskaSpelCoupon(
  product: TipsProductSlug,
): Promise<SvenskaSpelCoupon> {
  const urls = SVENSKA_SPEL_API_URLS[product];
  const errors: string[] = [];

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; StryktipsCommunity/1.0; +community bot)",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        next: { revalidate: 120 },
      });

      if (!res.ok) {
        errors.push(`${url} → HTTP ${res.status}`);
        continue;
      }

      const json: unknown = await res.json();
      const coupon = mapDrawResponseToCoupon(json);

      if (!coupon || coupon.matches.length === 0) {
        errors.push(`${url} → Kunde inte tolka svaret (oväntad JSON-struktur)`);
        continue;
      }

      return coupon;
    } catch (e) {
      errors.push(
        `${url} → ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }

  throw new Error(
    `Kunde inte hämta kupong för ${product}. Försökte:\n${errors.join("\n")}`,
  );
}
