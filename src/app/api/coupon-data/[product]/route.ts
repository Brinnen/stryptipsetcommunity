import { NextResponse } from "next/server";
import type { CouponDataPayload } from "@/lib/coupon/types";
import { loadCouponFromDatabase } from "@/lib/sync/coupon-sync";
import { fetchSvenskaSpelCoupon } from "@/lib/svenskaspel/fetch-coupon";
import { isTipsProductSlug } from "@/lib/svenskaspel/urls";
export async function GET(
  _request: Request,
  context: { params: Promise<{ product: string }> },
) {
  const { product } = await context.params;
  if (!isTipsProductSlug(product)) {
    return NextResponse.json({ error: "Okänd produkt" }, { status: 400 });
  }

  try {
    const fromDb = await loadCouponFromDatabase(product);
    if (fromDb) {
      return NextResponse.json(fromDb);
    }

    const live = await fetchSvenskaSpelCoupon(product);
    const payload: CouponDataPayload = {
      ...live,
      dataSource: "live",
      matches: live.matches.map((m) => ({ ...m, enrichment: {} })),
    };
    return NextResponse.json(payload);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Okänt fel";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
