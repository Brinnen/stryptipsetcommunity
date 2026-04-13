import type { CouponMatch, SvenskaSpelCoupon } from "./types";

/**
 * Shape of a single draw from the Svenska Spel JSON API.
 * URL: https://api.spela.svenskaspel.se/draw/1/{product}/draws
 */
type DrawEvent = {
  eventNumber: number;
  cancelled?: boolean;
  eventDescription?: string;
  match?: {
    matchId?: number;
    matchStart?: string;
    participants?: Array<{
      type: string; // "home" | "away"
      name: string;
    }>;
  };
  // Fields we don't map but exist: odds, svenskaFolket, etc.
};

type Draw = {
  productName?: string;
  productId?: number;
  drawNumber: number;
  drawComment?: string | null;
  regCloseTime?: string | null;
  drawEvents?: DrawEvent[];
};

type DrawApiResponse = {
  draws?: Draw[];
};

type Participant = { type: string; name: string };

function buildLabel(participants?: Participant[]): string {
  if (!participants?.length) return "Okänd match";
  const home = participants.find((p) => p.type === "home")?.name ?? "?";
  const away = participants.find((p) => p.type === "away")?.name ?? "?";
  return `${home} - ${away}`;
}

/**
 * Maps the raw JSON response from Svenska Spel's draw API into our
 * normalized SvenskaSpelCoupon type.
 */
export function mapDrawResponseToCoupon(
  raw: unknown,
): SvenskaSpelCoupon | null {
  if (!raw || typeof raw !== "object") return null;

  const body = raw as DrawApiResponse;
  const draw = body.draws?.[0];
  if (!draw?.drawNumber || !draw.drawEvents?.length) return null;

  const matches: CouponMatch[] = draw.drawEvents
    .slice()
    .sort((a, b) => a.eventNumber - b.eventNumber)
    .map((e) => ({
      eventNumber: e.eventNumber,
      label: e.eventDescription || buildLabel(e.match?.participants),
      matchId: e.match?.matchId ?? e.eventNumber,
      matchStart: e.match?.matchStart ?? null,
      cancelled: e.cancelled ?? false,
    }));

  return {
    source: "svenskaspel",
    productId: draw.productId ?? 0,
    productName: draw.productName ?? "Okänd produkt",
    drawNumber: draw.drawNumber,
    drawComment: draw.drawComment ?? null,
    regCloseTime: draw.regCloseTime ?? null,
    matches,
  };
}
