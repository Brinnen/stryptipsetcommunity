/** Publika sidor för tipsprodukter (server-side fetch). */
export const SVENSKA_SPEL_TIPS_URL = {
  stryktipset: "https://spela.svenskaspel.se/stryktipset",
  europatipset: "https://spela.svenskaspel.se/europatipset",
} as const;

export type TipsProductSlug = keyof typeof SVENSKA_SPEL_TIPS_URL;

export function isTipsProductSlug(s: string): s is TipsProductSlug {
  return s === "stryktipset" || s === "europatipset";
}
