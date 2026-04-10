const MARKER = "_svs.tipsen.data.preloadedState=";

/**
 * Plockar ut JSON-objektet efter markören (hanterar `{` i strängvärden).
 */
export function extractTipsenPreloadedState(html: string): unknown {
  const idx = html.indexOf(MARKER);
  if (idx === -1) return null;

  let start = idx + MARKER.length;
  while (start < html.length && /\s/.test(html[start]!)) start++;
  if (html[start] !== "{") return null;

  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = start; i < html.length; i++) {
    const c = html[i]!;

    if (escape) {
      escape = false;
      continue;
    }
    if (c === "\\" && inString) {
      escape = true;
      continue;
    }
    if (c === '"' && !escape) {
      inString = !inString;
      continue;
    }
    if (inString) continue;

    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) {
        const jsonStr = html.slice(start, i + 1);
        return JSON.parse(jsonStr) as unknown;
      }
    }
  }

  return null;
}
