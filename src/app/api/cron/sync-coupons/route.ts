import { NextResponse } from "next/server";
import { syncCouponProduct } from "@/lib/sync/coupon-sync";
import { isTipsProductSlug, type TipsProductSlug } from "@/lib/svenskaspel/urls";

export const dynamic = "force-dynamic";
/**
 * Hobby ~10s hård gräns. Pro kan använda högre värde — en produkt per anrop (t.ex. ?product=)
 * minskar risk för 504.
 * @see https://vercel.com/docs/functions/runtimes#max-duration
 */
export const maxDuration = 60;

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

  const url = new URL(request.url);
  const only = url.searchParams.get("product");
  let products: readonly TipsProductSlug[];
  if (only) {
    if (!isTipsProductSlug(only)) {
      return NextResponse.json(
        { error: "Ogiltig product (stryktipset|europatipset)" },
        { status: 400 },
      );
    }
    products = [only];
  } else {
    products = ["stryktipset", "europatipset"];
  }

  const results: Record<string, { ok: boolean; error?: string }> = {};

  for (const product of products) {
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
    {
      ok: allOk,
      results,
      at: new Date().toISOString(),
      ...(only ? { product: only } : {}),
    },
    { status: allOk ? 200 : 207 },
  );
}
