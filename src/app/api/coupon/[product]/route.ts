import { NextResponse } from "next/server";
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
    const coupon = await fetchSvenskaSpelCoupon(product);
    return NextResponse.json(coupon);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Okänt fel";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
