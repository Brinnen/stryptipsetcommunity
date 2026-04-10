import { NextResponse } from "next/server";
import { syncCouponProduct } from "@/lib/sync/coupon-sync";

export const dynamic = "force-dynamic";
/**
 * Hobby/Free: max 10s (Vercel). Sätt högre på Pro om synken behöver mer tid.
 * @see https://vercel.com/docs/functions/runtimes#max-duration
 */
export const maxDuration = 10;

/**
 * GET — anropas av Vercel Cron enligt vercel.json.
 * Vercel skickar Authorization: Bearer <CRON_SECRET> om CRON_SECRET finns i projektet.
 * Manuellt test: samma Bearer som COUPON_SYNC_SECRET funkar också.
 */
export async function GET(request: Request) {
  const validTokens = [process.env.CRON_SECRET, process.env.COUPON_SYNC_SECRET].filter(
    (v): v is string => Boolean(v),
  );

  if (validTokens.length === 0) {
    return NextResponse.json(
      { error: "Sätt CRON_SECRET eller COUPON_SYNC_SECRET i miljön" },
      { status: 503 },
    );
  }

  const auth = request.headers.get("authorization");
  const raw = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const token = raw?.trim() ?? null;
  if (!token || !validTokens.includes(token)) {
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
