"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * Route-level error boundary. Catches runtime errors in server/client
 * components under the app/ segment. See
 * node_modules/next/dist/docs/ for the Next 16 conventions.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to the browser console; server-side this ends up in Vercel logs via
    // the digest, so we don't ship error payloads to third parties yet.
    console.error("App error boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-red-700 dark:text-red-400">
          Något gick fel
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          Vi kunde inte ladda sidan
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Försök igen om en stund. Om det här händer ofta, hör av dig så
          tittar vi på det.
        </p>
        {error.digest ? (
          <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-500">
            Felreferens: {error.digest}
          </p>
        ) : null}
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Försök igen
          </button>
          <Link
            href="/"
            className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
          >
            Till startsidan
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
