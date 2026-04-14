import { describe, expect, it } from "vitest";
import { mapPreloadedStateToCoupon } from "../map-state";

const validState = {
  Draws: {
    ids: ["round-1"],
    entities: {
      "round-1": {
        productName: "Stryktipset",
        productId: 101,
        drawNumber: 6108,
        drawComment: "Veckans kupong",
        regCloseTime: "2026-04-19T14:59:00Z",
        drawEvents: [
          {
            eventNumber: 2,
            eventDescription: "Liverpool - Fulham",
            matchId: 777,
            cancelled: false,
          },
          {
            eventNumber: 1,
            eventDescription: "Arsenal - Chelsea",
            matchId: 555,
            cancelled: true,
          },
        ],
      },
    },
  },
  SportEvents: {
    "555": { matchStart: "2026-04-19T15:00:00Z" },
    "777": { matchStart: "2026-04-19T17:30:00Z" },
  },
};

describe("mapPreloadedStateToCoupon", () => {
  it("returns null for bad input", () => {
    expect(mapPreloadedStateToCoupon(null)).toBeNull();
    expect(mapPreloadedStateToCoupon({})).toBeNull();
    expect(mapPreloadedStateToCoupon({ Draws: { ids: [] } })).toBeNull();
  });

  it("maps the first draw to a normalized coupon, sorted by event number", () => {
    const coupon = mapPreloadedStateToCoupon(validState);
    expect(coupon).not.toBeNull();
    expect(coupon!.productName).toBe("Stryktipset");
    expect(coupon!.drawNumber).toBe(6108);
    expect(coupon!.matches).toHaveLength(2);
    expect(coupon!.matches[0]).toEqual({
      eventNumber: 1,
      label: "Arsenal - Chelsea",
      matchId: 555,
      matchStart: "2026-04-19T15:00:00Z",
      cancelled: true,
    });
    expect(coupon!.matches[1].eventNumber).toBe(2);
  });

  it("treats a missing SportEvents entry as null matchStart", () => {
    const state = {
      ...validState,
      SportEvents: {},
    };
    const coupon = mapPreloadedStateToCoupon(state);
    expect(coupon!.matches[0].matchStart).toBeNull();
  });

  it("returns null when the referenced entity is missing", () => {
    const state = {
      Draws: { ids: ["missing"], entities: {} },
    };
    expect(mapPreloadedStateToCoupon(state)).toBeNull();
  });
});
