import type { MatchEnrichment } from "@/lib/coupon/types";
import type { CouponMatch } from "@/lib/svenskaspel/types";
import { RAPIDAPI_PATH_PREFIX } from "./config";
import { rapidApiGet, unwrapResponse } from "./client";

const p = (path: string) =>
  `${RAPIDAPI_PATH_PREFIX}${path.startsWith("/") ? path : `/${path}`}`;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function parseHomeAway(label: string): { home: string; away: string } | null {
  const parts = label.split(/\s-\s/);
  if (parts.length < 2) return null;
  return {
    home: parts[0]!.trim(),
    away: parts.slice(1).join(" - ").trim(),
  };
}

type TeamRow = { team?: { id?: number; name?: string } };

function firstTeamId(searchBody: unknown): number | null {
  const rows = unwrapResponse<TeamRow | { id?: number; team?: { id?: number } }>(
    searchBody,
  );
  const row = rows[0];
  if (!row || typeof row !== "object") return null;
  const nested = "team" in row ? row.team?.id : undefined;
  const flat = "id" in row ? (row as { id?: number }).id : undefined;
  const id = typeof nested === "number" ? nested : flat;
  return typeof id === "number" ? id : null;
}

function pickFixtureForDate(
  fixturesBody: unknown,
  isoDatePrefix: string | null,
): { fixture: unknown; raw: unknown } | null {
  const rows = unwrapResponse<{ fixture?: { id?: number; date?: string } }>(
    fixturesBody,
  );
  if (rows.length === 0) return null;
  if (!isoDatePrefix) return { fixture: rows[0], raw: fixturesBody };
  const day = isoDatePrefix.slice(0, 10);
  const hit = rows.find((r) => r.fixture?.date?.startsWith(day));
  return { fixture: hit ?? rows[0], raw: fixturesBody };
}

async function safe<T>(
  label: string,
  fn: () => Promise<T>,
): Promise<{ label: string; data?: T; error?: string }> {
  try {
    const data = await fn();
    return { label, data };
  } catch (e) {
    return {
      label,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

/**
 * Hämtar så mycket som möjligt kring en kupongrad från RapidAPI (API-Football-lik + rotvägar för Free API Live Football Data).
 * Misslyckade delar loggas i enrichment.partial under nyckeln `_errors`.
 */
export async function enrichCouponMatch(
  match: CouponMatch,
): Promise<MatchEnrichment> {
  if (!match.label || match.cancelled) return {};

  const names = parseHomeAway(match.label);
  if (!names) return { _parseError: "Kunde inte tolka Hemma - Borta" };

  const datePrefix = match.matchStart ? match.matchStart.slice(0, 10) : null;

  const homeSearch = await rapidApiGet(p("/teams"), {
    search: names.home,
  });
  const awaySearch = await rapidApiGet(p("/teams"), {
    search: names.away,
  });
  await sleep(150);

  const homeId = firstTeamId(homeSearch);
  const awayId = firstTeamId(awaySearch);

  const out: MatchEnrichment = {
    teamSearch: {
      home: homeSearch,
      away: awaySearch,
      homeTeamId: homeId,
      awayTeamId: awayId,
    },
  };

  if (homeId == null || awayId == null) {
    out._errors = [{ step: "teamSearch", message: "Saknar lag-ID" }];
    return out;
  }

  const h2h = await rapidApiGet(p("/fixtures"), {
    h2h: `${homeId}-${awayId}`,
    last: 15,
  });
  await sleep(150);

  const picked = pickFixtureForDate(h2h, datePrefix);
  const fx = picked?.fixture as
    | { fixture?: { id?: number; date?: string }; league?: { id?: number } }
    | undefined;
  const fixtureId =
    fx && typeof fx === "object" && fx.fixture && typeof fx.fixture.id === "number"
      ? fx.fixture.id
      : null;

  out.h2hFixtures = h2h;
  if (fixtureId == null) {
    out._errors = [{ step: "fixture", message: "Hittade ingen matchande fixture" }];
    return out;
  }

  out.fixtureId = fixtureId;
  out.leagueId = fx?.league?.id ?? null;

  const fixtureDetail = await safe("fixture", () =>
    rapidApiGet(p("/fixtures"), { id: fixtureId }),
  );
  await sleep(120);
  const lineups = await safe("lineups", () =>
    rapidApiGet(p("/fixtures/lineups"), { fixture: fixtureId }),
  );
  await sleep(120);
  const odds = await safe("odds", () =>
    rapidApiGet(p("/odds"), { fixture: fixtureId }),
  );
  await sleep(120);
  const predictions = await safe("predictions", () =>
    rapidApiGet(p("/predictions"), { fixture: fixtureId }),
  );
  await sleep(120);
  const statistics = await safe("statistics", () =>
    rapidApiGet(p("/fixtures/statistics"), { fixture: fixtureId }),
  );
  await sleep(120);
  const events = await safe("events", () =>
    rapidApiGet(p("/fixtures/events"), { fixture: fixtureId }),
  );
  await sleep(120);
  const players = await safe("players", () =>
    rapidApiGet(p("/fixtures/players"), { fixture: fixtureId }),
  );

  const partial: Record<string, unknown> = {
    fixture: fixtureDetail.data ?? fixtureDetail.error,
    lineups: lineups.data ?? lineups.error,
    odds: odds.data ?? odds.error,
    predictions: predictions.data ?? predictions.error,
    statistics: statistics.data ?? statistics.error,
    events: events.data ?? events.error,
    players: players.data ?? players.error,
  };

  const errs: { step: string; message: string }[] = [];
  for (const s of [
    fixtureDetail,
    lineups,
    odds,
    predictions,
    statistics,
    events,
    players,
  ]) {
    if (s.error) errs.push({ step: s.label, message: s.error });
  }
  if (errs.length) partial._errors = errs;

  out.api = partial;
  return out;
}
