import type { CouponMatch, SvenskaSpelCoupon } from "@/lib/svenskaspel/types";

/** RapidAPI-paket per match (fylls vid synk). */
export type MatchEnrichment = Record<string, unknown>;

export type EnrichedCouponMatch = CouponMatch & {
  enrichment: MatchEnrichment;
};

export type CouponDataPayload = Omit<SvenskaSpelCoupon, "matches"> & {
  dataSource: "database" | "live";
  roundDbId?: string;
  matches: EnrichedCouponMatch[];
};
