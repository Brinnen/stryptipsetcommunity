import { extractTipsenPreloadedState } from "./extract-state";
import { mapPreloadedStateToCoupon } from "./map-state";
import type { SvenskaSpelCoupon } from "./types";
import { SVENSKA_SPEL_TIPS_URL, type TipsProductSlug } from "./urls";

const FETCH_OPTS: RequestInit = {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (compatible; StryktipsCommunity/1.0; +community bot)",
    Accept: "text/html,application/xhtml+xml",
  },
  next: { revalidate: 120 },
};

export async function fetchSvenskaSpelCoupon(
  product: TipsProductSlug,
): Promise<SvenskaSpelCoupon> {
  const url = SVENSKA_SPEL_TIPS_URL[product];
  const res = await fetch(url, FETCH_OPTS);
  if (!res.ok) {
    throw new Error(`Svenska Spel svarade ${res.status}`);
  }
  const html = await res.text();
  const raw = extractTipsenPreloadedState(html);
  const coupon = mapPreloadedStateToCoupon(raw);
  if (!coupon || coupon.matches.length === 0) {
    throw new Error("Kunde inte läsa kupongdata (sida ändrad?)");
  }
  return coupon;
}
