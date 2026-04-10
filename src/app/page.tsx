import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/lib/site";

const SVENSKA_SPEL_STRYKTIPSET =
  "https://spela.svenskaspel.se/stryktipset";
const SVENSKA_SPEL_EUROPATIPSET =
  "https://spela.svenskaspel.se/europatipset";

function JsonLd() {
  const siteUrl = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Stryktips-community",
    url: siteUrl,
    description:
      "Community och portal för Stryktipset och Europatipset — kupong, topplistor och bolag.",
    inLanguage: "sv-SE",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function IconTicket(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden
    >
      <path d="M2 9a3 3 0 0 1 0 6v1a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  );
}

function IconUsers(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={props.className}
      aria-hidden
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconChart(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={props.className}
      aria-hidden
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}

function IconZap(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={props.className}
      aria-hidden
    >
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  );
}

const features = [
  {
    title: "Kupong som känns igen",
    text: "Bygg 1X2-rader utifrån samma omgång som på kupongen — tydligt på mobil och desktop.",
    icon: IconTicket,
  },
  {
    title: "Community & bolag",
    text: "Jämför rader, diskutera matcher och skapa grupper som spelar tillsammans.",
    icon: IconUsers,
  },
  {
    title: "Form & statistik",
    text: "Kopplat mot fotbollsdata så du snabbt ser läget inför omgången (rullar ut löpande).",
    icon: IconChart,
  },
  {
    title: "Snabbt & lättnavigerat",
    text: "Byggd för att ladda snabbt, funka med tangentbord och skärmläsare.",
    icon: IconZap,
  },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd />
      <div className="flex min-h-full flex-col">
        <a
          href="#innehall"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Hoppa till innehåll
        </a>
        <SiteHeader />

        <main id="innehall">
          <section
            className="portal-grid-bg border-b border-zinc-200/80 dark:border-zinc-800/80"
            aria-labelledby="hero-heading"
          >
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
              <div className="max-w-2xl">
                <p className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  Portal 2026 · tips &amp; community
                </p>
                <h1
                  id="hero-heading"
                  className="mt-5 text-balance text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-5xl sm:leading-[1.1]"
                >
                  Allt på samma ställe för{" "}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    Stryktipset
                  </span>{" "}
                  och{" "}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    Europatipset
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Planera kupongen, följ formen och häng med communityt — utan
                  onödig bråte. Byggt för att vara snabbt, tydligt och
                  användarvänligt.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/kupong"
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                  >
                    Öppna kupongbyggaren
                  </Link>
                  <Link
                    href="/topplista"
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white/80 px-6 py-3.5 text-base font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900/50 dark:text-white dark:hover:bg-zinc-800"
                  >
                    Se topplistan
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section
            className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
            aria-labelledby="kuponger-heading"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="kuponger-heading"
                  className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
                >
                  Veckans kuponger
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Officiellt spel och regler hos Svenska Spel — vi länkar dit du
                  behöver.
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition hover:border-emerald-500/35 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-emerald-500/30">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                      Stryktipset
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      13 matcher, klassisk svensk kupong. Spela hos Svenska Spel
                      — bygg och jämför här.
                    </p>
                  </div>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    aria-hidden
                  >
                    <IconTicket className="h-5 w-5" />
                  </span>
                </div>
                <a
                  href={SVENSKA_SPEL_STRYKTIPSET}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
                >
                  Till Stryktipset hos Svenska Spel
                  <span aria-hidden> ↗</span>
                </a>
              </article>
              <article className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition hover:border-emerald-500/35 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-emerald-500/30">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                      Europatipset
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      Matcher från hela Europa. Samma tänk: planera här, spela
                      officiellt hos Svenska Spel.
                    </p>
                  </div>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    aria-hidden
                  >
                    <IconChart className="h-5 w-5" />
                  </span>
                </div>
                <a
                  href={SVENSKA_SPEL_EUROPATIPSET}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
                >
                  Till Europatipset hos Svenska Spel
                  <span aria-hidden> ↗</span>
                </a>
              </article>
            </div>
          </section>

          <section
            className="border-y border-zinc-200/80 bg-zinc-100/50 dark:border-zinc-800/80 dark:bg-zinc-900/30"
            aria-labelledby="funktioner-heading"
          >
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
              <h2
                id="funktioner-heading"
                className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
              >
                Det här bygger vi för dig
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                Fokus på nytta: mindre brus, mer översikt — oavsett om du
                spelar varje vecka eller bara kollar form.
              </p>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(({ title, text, icon: Icon }) => (
                  <li key={title}>
                    <div className="flex h-full flex-col rounded-2xl border border-transparent bg-white p-5 shadow-sm dark:bg-zinc-950/50">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
            aria-labelledby="flode-heading"
          >
            <h2
              id="flode-heading"
              className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
            >
              Nyheter &amp; resultat
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Snart: nyheter och utfall kopplade till veckans matcher — så du
              slipper hoppa mellan flikar.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-dashed border-zinc-300 bg-white/80 p-8 dark:border-zinc-700 dark:bg-zinc-900/30">
                <h3 className="font-semibold text-zinc-900 dark:text-white">
                  Nyheter kring omgången
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Vi filtrerar det som rör lag och matcher på kupongen — på gång
                  när datan är på plats.
                </p>
              </article>
              <article className="rounded-2xl border border-dashed border-zinc-300 bg-white/80 p-8 dark:border-zinc-700 dark:bg-zinc-900/30">
                <h3 className="font-semibold text-zinc-900 dark:text-white">
                  Senaste resultat
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Förra omgångens utfall och hur det går för communityt — kommer
                  i samma vy.
                </p>
              </article>
            </div>
          </section>

          <section
            className="border-t border-zinc-200/80 bg-emerald-600 dark:bg-emerald-800"
            aria-labelledby="cta-heading"
          >
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-14">
              <div className="max-w-xl">
                <h2
                  id="cta-heading"
                  className="text-2xl font-semibold tracking-tight text-white"
                >
                  Redo att bygga veckans rad?
                </h2>
                <p className="mt-2 text-emerald-50/95">
                  Gå till kupongbyggaren — samma struktur som på kupongen, med
                  1X2 per match.
                </p>
              </div>
              <div className="mt-6 shrink-0 lg:mt-0">
                <Link
                  href="/kupong"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50 sm:w-auto dark:text-emerald-900"
                >
                  Till kupongen
                </Link>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
