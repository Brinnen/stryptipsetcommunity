import { getRapidApiKey, RAPIDAPI_FOOTBALL_HOST } from "./config";

export type RapidJson = Record<string, unknown>;

export async function rapidApiGet(
  path: string,
  query?: Record<string, string | number | undefined>,
): Promise<unknown> {
  const key = getRapidApiKey();
  if (!key) throw new Error("RAPIDAPI_KEY saknas");

  const url = new URL(`https://${RAPIDAPI_FOOTBALL_HOST}${path}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined) continue;
      url.searchParams.set(k, String(v));
    }
  }

  const res = await fetch(url.toString(), {
    headers: {
      "X-RapidAPI-Key": key,
      "X-RapidAPI-Host": RAPIDAPI_FOOTBALL_HOST,
      Accept: "application/json",
    },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    const t = await res.text();
    throw new Error(`RapidAPI ${res.status}: ${t.slice(0, 200)}`);
  }

  const json = (await res.json()) as {
    errors?: Record<string, string | string[]>;
  };
  const tokenErr = json.errors?.token;
  if (typeof tokenErr === "string" && tokenErr.length) {
    throw new Error(`RapidAPI: ${tokenErr}`);
  }

  return json as unknown;
}

/** Vanliga former: { response }, { data }, { results }, eller rå array. */
export function unwrapResponse<T = unknown>(body: unknown): T[] {
  if (!body || typeof body !== "object") return [];
  const o = body as RapidJson;
  if (Array.isArray(o.response)) return o.response as T[];
  if (Array.isArray(o.data)) return o.data as T[];
  if (Array.isArray(o.results)) return o.results as T[];
  if (Array.isArray(body)) return body as T[];
  return [];
}
