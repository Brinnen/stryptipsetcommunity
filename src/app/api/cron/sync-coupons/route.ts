import { NextResponse } from "next/server";
import { syncCouponProduct } from "@/lib/sync/coupon-sync";

export const dynamic = "force-dynamic";
/** Höj på Vercel Pro om synken tar lång tid (många RapidAPI-anrop). */
export const maxDuration = 300;

/**
 * GET — anropas av Vercel Cron enligt vercel.json.
 * Vercel skickar Authorization: Bearer <CRON_SECRET> om CRON_SECRET finns i projektet.
 * Manuellt test: samma Bearer som COUPON_SYNC_SECRET funkar också.
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const syncSecret = process.env.COUPON_SYNC_SECRET;
  const expected = cronSecret ?? syncSecret;

  if (!expected) {
    return NextResponse.json(
      { error: "Sätt CRON_SECRET eller COUPON_SYNC_SECRET i miljön" },
      { status: 503 },
    );
  }

  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (token !== expected) {
    return NextResponse.json({ error: "Otillåtet" }, { status: 401 });
  }

  const results: Record<string, { ok: boolean; error?: string }> = {};

  for (const product of ["stryktipset", "europatipset"] as const) {
    try {
      await syncCouponProduct(product);
      results[product] = { ok: true };
    } catch (e) {
      results[product] = {
        ok: false,
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  const allOk = Object.values(results).every((r) => r.ok);
  return NextResponse.json(
    { ok: allOk, results, at: new Date().toISOString() },
    { status: allOk ? 200 : 207 },
  );
}
