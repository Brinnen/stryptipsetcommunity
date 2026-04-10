export const RAPIDAPI_FOOTBALL_HOST =
  process.env.RAPIDAPI_FOOTBALL_HOST ??
  "free-api-live-football-data.p.rapidapi.com";

/**
 * Sökvägsprefix före /teams, /fixtures, …
 * - "" (default) — Free API Live Football Data: `/teams`, `/fixtures`, …
 * - "/api/v3" — om du byter till en API-Football-kompatibel proxy på annan host
 */
export const RAPIDAPI_PATH_PREFIX = (
  process.env.RAPIDAPI_PATH_PREFIX ?? ""
).replace(/\/$/, "");

export function getRapidApiKey(): string | null {
  const k = process.env.RAPIDAPI_KEY;
  return k && k.length > 0 ? k : null;
}
