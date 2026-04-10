import type { CouponMatch, SvenskaSpelCoupon } from "./types";

type DrawEntity = {
  productName: string;
  productId: number;
  drawNumber: number;
  drawComment?: string | null;
  regCloseTime?: string | null;
  drawEvents?: Array<{
    cancelled: boolean;
    eventDescription: string;
    eventNumber: number;
    matchId: number;
  }>;
};

type SportEvent = {
  matchStart?: string;
};

type PreloadedState = {
  Draws?: {
    ids?: string[];
    entities?: Record<string, DrawEntity>;
  };
  SportEvents?: Record<string, SportEvent>;
};

export function mapPreloadedStateToCoupon(
  raw: unknown,
): SvenskaSpelCoupon | null {
  if (!raw || typeof raw !== "object") return null;
  const state = raw as PreloadedState;
  const draws = state.Draws;
  if (!draws?.ids?.length || !draws.entities) return null;

  const firstId = draws.ids[0];
  if (!firstId) return null;
  const entity = draws.entities[firstId];
  if (!entity) return null;

  const sportEvents = state.SportEvents ?? {};
  const rows: CouponMatch[] = (entity.drawEvents ?? [])
    .slice()
    .sort((a, b) => a.eventNumber - b.eventNumber)
    .map((e) => ({
      eventNumber: e.eventNumber,
      label: e.eventDescription,
      matchId: e.matchId,
      matchStart: sportEvents[String(e.matchId)]?.matchStart ?? null,
      cancelled: e.cancelled,
    }));

  return {
    source: "svenskaspel",
    productId: entity.productId,
    productName: entity.productName,
    drawNumber: entity.drawNumber,
    drawComment: entity.drawComment ?? null,
    regCloseTime: entity.regCloseTime ?? null,
    matches: rows,
  };
}
