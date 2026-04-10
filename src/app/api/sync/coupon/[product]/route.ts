import { NextResponse } from "next/server";
import { syncCouponProduct } from "@/lib/sync/coupon-sync";
import { isTipsProductSlug } from "@/lib/svenskaspel/urls";

/**
 * POST — kör synk: Svenska Spel → Supabase + RapidAPI per match.
 * Skydda med hemlighet (samma som i Vercel cron / manuellt anrop).
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ product: string }> },
) {
  const secret = process.env.COUPON_SYNC_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "COUPON_SYNC_SECRET är inte konfigurerad" },
      { status: 503 },
    );
  }

  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const headerSecret = request.headers.get("x-sync-secret");
  if (token !== secret && headerSecret !== secret) {
    return NextResponse.json({ error: "Otillåtet" }, { status: 401 });
  }

  const { product } = await context.params;
  if (!isTipsProductSlug(product)) {
    return NextResponse.json({ error: "Okänd produkt" }, { status: 400 });
  }

  try {
    const data = await syncCouponProduct(product);
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Okänt fel";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
