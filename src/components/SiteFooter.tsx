import Link from "next/link";

const external = {
  stryktipset: "https://spela.svenskaspel.se/stryktipset",
  europatipset: "https://spela.svenskaspel.se/europatipset",
  spelpaus: "https://www.spelpaus.se",
  ansvarsfullt: "https://www.stodlinjen.se",
};

export function SiteFooter() {
  return (
    <footer
      className="border-t border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-zinc-950"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-semibold tracking-tight text-zinc-900 dark:text-white">
              Stryktips-community
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              En oberoende mötesplats för dig som följer Stryktipset och
              Europatipset — kupong, form och community.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Utforska
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <Link
                  href="/kupong"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Kupongbyggare
                </Link>
              </li>
              <li>
                <Link
                  href="/topplista"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Topplista
                </Link>
              </li>
              <li>
                <Link
                  href="/grupper"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Bolag &amp; grupper
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Logga in
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Officiellt spel
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={external.stryktipset}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Stryktipset (Svenska Spel)
                </a>
              </li>
              <li>
                <a
                  href={external.europatipset}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Europatipset (Svenska Spel)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Ansvar
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={external.spelpaus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Spelpaus
                </a>
              </li>
              <li>
                <a
                  href={external.ansvarsfullt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-emerald-400"
                >
                  Stödlinjen
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="text-center text-xs leading-relaxed text-zinc-500 dark:text-zinc-500">
            Stryktips-community är inte anslutet till Svenska Spel. Spela
            ansvarsfullt — endast för myndiga.
          </p>
        </div>
      </div>
    </footer>
  );
}
