import type { CouponDataPayload } from "@/lib/coupon/types";
import { enrichCouponMatch } from "@/lib/rapidapi/enrich-match";
import { getRapidApiKey } from "@/lib/rapidapi/config";
import { fetchSvenskaSpelCoupon } from "@/lib/svenskaspel/fetch-coupon";
import { createAnonServerClient } from "@/lib/supabase/anon-server";
import { createServiceRoleClient } from "@/lib/supabase/service";
import type { TipsProductSlug } from "@/lib/svenskaspel/urls";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function syncCouponProduct(
  product: TipsProductSlug,
): Promise<CouponDataPayload> {
  const svc = createServiceRoleClient();
  if (!svc) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY och NEXT_PUBLIC_SUPABASE_URL krävs");
  }

  const coupon = await fetchSvenskaSpelCoupon(product);
  const hasRapid = Boolean(getRapidApiKey());

  const { data: roundRow, error: roundErr } = await svc
    .from("coupon_rounds")
    .upsert(
      {
        product,
        draw_number: coupon.drawNumber,
        product_id: coupon.productId,
        product_name: coupon.productName,
        draw_comment: coupon.drawComment,
        reg_close_time: coupon.regCloseTime,
        synced_at: new Date().toISOString(),
      },
      { onConflict: "product,draw_number" },
    )
    .select("id")
    .single();

  if (roundErr || !roundRow) {
    throw new Error(roundErr?.message ?? "Kunde inte spara omgång");
  }

  const roundId = roundRow.id as string;

  const enrichedMatches: CouponDataPayload["matches"] = [];

  for (const m of coupon.matches) {
    let enrichment: Record<string, unknown> = {};
    if (hasRapid && !m.cancelled) {
      try {
        enrichment = await enrichCouponMatch(m);
      } catch (e) {
        enrichment = {
          _fatal: e instanceof Error ? e.message : String(e),
        };
      }
      await sleep(200);
    }

    const { error: upErr } = await svc.from("coupon_matches").upsert(
      {
        round_id: roundId,
        event_number: m.eventNumber,
        svenskaspel_match_id: m.matchId,
        label: m.label,
        match_start: m.matchStart,
        cancelled: m.cancelled,
        rapidapi_fixture_id:
          typeof enrichment.fixtureId === "number" ? enrichment.fixtureId : null,
        rapidapi_home_team_id: (() => {
          const id = (
            enrichment.teamSearch as { homeTeamId?: number } | undefined
          )?.homeTeamId;
          return typeof id === "number" ? id : null;
        })(),
        rapidapi_away_team_id: (() => {
          const id = (
            enrichment.teamSearch as { awayTeamId?: number } | undefined
          )?.awayTeamId;
          return typeof id === "number" ? id : null;
        })(),
        rapidapi_league_id:
          typeof enrichment.leagueId === "number" ? enrichment.leagueId : null,
        enrichment,
      },
      { onConflict: "round_id,event_number" },
    );

    if (upErr) {
      throw new Error(upErr.message);
    }

    if (
      hasRapid &&
      typeof enrichment.fixtureId === "number" &&
      enrichment.api
    ) {
      const fid = enrichment.fixtureId as number;
      await svc.from("api_entity_cache").upsert(
        {
          entity_kind: "rapid_fixture",
          external_key: String(fid),
          payload: enrichment as unknown as Record<string, unknown>,
          fetched_at: new Date().toISOString(),
        },
        { onConflict: "entity_kind,external_key" },
      );
    }

    enrichedMatches.push({
      ...m,
      enrichment,
    });
  }

  return {
    ...coupon,
    dataSource: "database",
    roundDbId: roundId,
    matches: enrichedMatches,
  };
}

export async function loadCouponFromDatabase(
  product: TipsProductSlug,
): Promise<CouponDataPayload | null> {
  const svc = createAnonServerClient();
  if (!svc) return null;

  const { data: round, error: rErr } = await svc
    .from("coupon_rounds")
    .select("id, product_id, product_name, draw_number, draw_comment, reg_close_time")
    .eq("product", product)
    .order("draw_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (rErr || !round) return null;

  const { data: rows, error: mErr } = await svc
    .from("coupon_matches")
    .select(
      "event_number, svenskaspel_match_id, label, match_start, cancelled, enrichment",
    )
    .eq("round_id", round.id)
    .order("event_number", { ascending: true });

  if (mErr || !rows?.length) return null;

  const matches: CouponDataPayload["matches"] = rows.map((row) => ({
    eventNumber: row.event_number as number,
    label: row.label as string,
    matchId: Number(row.svenskaspel_match_id),
    matchStart: row.match_start as string | null,
    cancelled: Boolean(row.cancelled),
    enrichment:
      row.enrichment && typeof row.enrichment === "object"
        ? (row.enrichment as Record<string, unknown>)
        : {},
  }));

  return {
    source: "svenskaspel",
    productId: round.product_id as number,
    productName: (round.product_name as string) ?? product,
    drawNumber: round.draw_number as number,
    drawComment: (round.draw_comment as string) ?? null,
    regCloseTime: (round.reg_close_time as string) ?? null,
    dataSource: "database",
    roundDbId: round.id as string,
    matches,
  };
}
