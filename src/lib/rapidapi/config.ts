/**
 * API-Football (api-sports). Creativesdev "Free API Live Football Data" har andra REST-vägar — använd inte den hosten här.
 */
export const RAPIDAPI_FOOTBALL_HOST =
  process.env.RAPIDAPI_FOOTBALL_HOST ?? "v3.football.api-sports.io";

/**
 * Sökvägsprefix före /teams, /fixtures, …
 * - "" (default) — API-Football v3
 * - "/api/v3" — om din RapidAPI-proxy kräver prefix (ovanligt för api-sports)
 */
export const RAPIDAPI_PATH_PREFIX = (
  process.env.RAPIDAPI_PATH_PREFIX ?? ""
).replace(/\/$/, "");

export function getRapidApiKey(): string | null {
  const k = process.env.RAPIDAPI_KEY;
  return k && k.length > 0 ? k : null;
}
