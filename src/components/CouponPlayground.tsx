"use client";

import { useCallback, useEffect, useState } from "react";
import type { CouponDataPayload } from "@/lib/coupon/types";
import type { TipsProductSlug } from "@/lib/svenskaspel/urls";

type Pick = "1" | "X" | "2";

export function CouponPlayground() {
  const [product, setProduct] = useState<TipsProductSlug>("stryktipset");
  const [data, setData] = useState<CouponDataPayload | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [picks, setPicks] = useState<Partial<Record<number, Pick>>>({});

  useEffect(() => {
    // Fetch inside the promise chain so we don't call setState synchronously
    // in the effect body (React 19 / Next 16 lint: set-state-in-effect).
    const ac = new AbortController();

    fetch(`/api/coupon-data/${product}`, { signal: ac.signal })
      .then(async (r) => {
        const j = (await r.json()) as CouponDataPayload | { error: string };
        if (!r.ok && "error" in j) throw new Error(j.error);
        if ("error" in j) throw new Error(j.error);
        if (!ac.signal.aborted) {
          setData(j);
          setErr(null);
          setLoading(false);
        }
      })
      .catch((e: unknown) => {
        if (ac.signal.aborted) return;
        setErr(e instanceof Error ? e.message : "Något gick fel");
        setLoading(false);
      });

    return () => {
      ac.abort();
    };
  }, [product]);

  const setPick = useCallback((eventNumber: number, value: Pick) => {
    setPicks((prev) => ({ ...prev, [eventNumber]: value }));
  }, []);

  const clearRow = useCallback((eventNumber: number) => {
    setPicks((prev) => {
      const next = { ...prev };
      delete next[eventNumber];
      return next;
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(["stryktipset", "europatipset"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              setProduct(p);
              setPicks({});
              setData(null);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              product === p
                ? "bg-emerald-700 text-white dark:bg-emerald-600"
                : "bg-zinc-200 text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            {p === "stryktipset" ? "Stryktipset" : "Europatipset"}
          </button>
        ))}
      </div>

      {loading && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Hämtar kupong…
        </p>
      )}
      {err && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {err}
        </p>
      )}

      {data && !loading && (
        <>
          <header className="space-y-1 border-b border-zinc-200 pb-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {data.productName} · dragning {data.drawNumber}
              {" · "}
              <span className="rounded bg-zinc-200 px-1.5 py-0.5 text-xs dark:bg-zinc-800">
                {data.dataSource === "database"
                  ? "Databas + API"
                  : "Live (ej synkad)"}
              </span>
            </p>
            {data.drawComment && (
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                {data.drawComment}
              </p>
            )}
            {data.regCloseTime && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Stänger:{" "}
                {new Date(data.regCloseTime).toLocaleString("sv-SE", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            )}
          </header>

          <ul className="space-y-3">
            {data.matches.map((m) => (
              <li
                key={m.eventNumber}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      #{m.eventNumber}
                    </span>
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">
                      {m.label}
                    </p>
                    {m.matchStart && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {new Date(m.matchStart).toLocaleString("sv-SE", {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    )}
                    {m.cancelled && (
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        Inställd / ogiltig
                      </p>
                    )}
                    {Object.keys(m.enrichment).length > 0 && (
                      <details className="mt-2 text-left">
                        <summary className="cursor-pointer text-xs text-emerald-700 dark:text-emerald-400">
                          Visa API-/databasdata för matchen
                        </summary>
                        <pre className="mt-2 max-h-64 overflow-auto rounded-lg bg-zinc-100 p-3 text-[10px] leading-tight text-zinc-800 dark:bg-black dark:text-zinc-300">
                          {JSON.stringify(m.enrichment, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["1", "X", "2"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        disabled={m.cancelled}
                        onClick={() =>
                          m.cancelled ? undefined : setPick(m.eventNumber, v)
                        }
                        className={`min-w-[3rem] rounded-lg border px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          picks[m.eventNumber] === v
                            ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                            : "border-zinc-300 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                    {picks[m.eventNumber] && !m.cancelled && (
                      <button
                        type="button"
                        onClick={() => clearRow(m.eventNumber)}
                        className="rounded-lg px-2 text-xs text-zinc-500 underline dark:text-zinc-400"
                      >
                        Rensa
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            Kupongdata hämtas från Svenska Spels publika sida för att spegla
            veckans matcher. Spara till konto och officiellt spel kommer som
            nästa steg.
          </p>
        </>
      )}
    </div>
  );
}
