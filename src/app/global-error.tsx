"use client";

/**
 * Top-level error boundary. Replaces the entire app shell when RootLayout
 * itself throws. Must render its own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="sv">
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-red-400">
            Allvarligt fel
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Sidan kraschade
          </h1>
          <p className="mt-4 text-zinc-400">
            Något gick riktigt snett. Försök ladda om sidan.
          </p>
          {error.digest ? (
            <p className="mt-2 font-mono text-xs text-zinc-500">
              Felreferens: {error.digest}
            </p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="mt-8 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Ladda om
          </button>
        </main>
      </body>
    </html>
  );
}
