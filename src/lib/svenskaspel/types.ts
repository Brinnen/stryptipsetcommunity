/** Normaliserad kupong för vår UI / API. */
export type CouponMatch = {
  eventNumber: number;
  /** Kort etikett, t.ex. "Liverpool - Fulham" */
  label: string;
  matchId: number;
  matchStart: string | null;
  cancelled: boolean;
};

export type SvenskaSpelCoupon = {
  source: "svenskaspel";
  productId: number;
  productName: string;
  drawNumber: number;
  drawComment: string | null;
  regCloseTime: string | null;
  matches: CouponMatch[];
};
