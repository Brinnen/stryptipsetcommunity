/** JSON API endpoints for Svenska Spel tips products (with fallbacks). */
export const SVENSKA_SPEL_API_URLS: Record<TipsProductSlug, string[]> = {
  stryktipset: [
    "https://api.spela.svenskaspel.se/draw/1/stryktipset/draws",
    "https://api.www.svenskaspel.se/draw/1/stryktipset/draws",
  ],
  europatipset: [
    "https://api.spela.svenskaspel.se/draw/1/europatipset/draws",
    "https://api.www.svenskaspel.se/draw/1/europatipset/draws",
  ],
} as const;

export type TipsProductSlug = "stryktipset" | "europatipset";

export function isTipsProductSlug(s: string): s is TipsProductSlug {
  return s === "stryktipset" || s === "europatipset";
}
