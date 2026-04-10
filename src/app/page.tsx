import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const SVENSKA_SPEL_STRYKTIPSET =
  "https://spela.svenskaspel.se/stryktipset";
const SVENSKA_SPEL_EUROPATIPSET =
  "https://spela.svenskaspel.se/europatipset";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-4 py-10 sm:px-6">
        <section className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Veckans tips
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Bygg kupong, jämför rader och följ communityt kring Stryktipset och
            Europatipset.
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-zinc-600 dark:text-zinc-400">
            Planera dina tecken, diskutera matcher och tävla på topplistor — med
            stöd för bolag där ni spelar tillsammans.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Stryktipset
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Officiell kupong och spel hos Svenska Spel.
            </p>
            <Link
              href={SVENSKA_SPEL_STRYKTIPSET}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
            >
              Öppna Stryktipset →
            </Link>
          </article>
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Europatipset
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Europakupongen med matcher från hela kontinenten.
            </p>
            <Link
              href={SVENSKA_SPEL_EUROPATIPSET}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
            >
              Öppna Europatipset →
            </Link>
          </article>
        </section>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Nyheter kring veckans matcher
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-500">
              Kommer: filter på lag i aktuell kupong
            </span>
          </div>
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
            Här kopplar vi nyheter till omgångens matcher (API + ev.
            nyhetsflöde). Bygg vidare med datamodell per omgång och lag.
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Förra veckans resultat
          </h2>
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
            Tabell med utfall för senast spelade Stryktips- och
            Europatipsomgångar — antingen manuellt under MVP eller via er
            egen datakälla.
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Min kupong",
              text: "Spara och uppdatera din rad, jämför med andra.",
            },
            {
              title: "Poäng & topplistor",
              text: "Gamification: vecka för vecka och över säsongen.",
            },
            {
              title: "Bolag",
              text: "Skapa grupper och spela tillsammans med tydliga roller.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {item.text}
              </p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        Oberoende community — inte kopplat till Svenska Spel. Spela
        ansvarsfullt.
      </footer>
    </div>
  );
}
