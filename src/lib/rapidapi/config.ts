export const RAPIDAPI_FOOTBALL_HOST =
  process.env.RAPIDAPI_FOOTBALL_HOST ??
  "free-api-live-football-data.p.rapidapi.com";

export function getRapidApiKey(): string | null {
  const k = process.env.RAPIDAPI_KEY;
  return k && k.length > 0 ? k : null;
}
