import Link from "next/link";

const nav = [
  { href: "/kupong", label: "Kupong" },
  { href: "/topplista", label: "Topplista" },
  { href: "/grupper", label: "Bolag" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 font-semibold tracking-tight text-zinc-900 dark:text-white"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white shadow-sm ring-1 ring-emerald-500/30 dark:bg-emerald-500"
            aria-hidden
          >
            ST
          </span>
          <span className="hidden min-[380px]:inline">Stryktips-community</span>
        </Link>
        <nav
          className="flex items-center gap-1 sm:gap-2"
          aria-label="Huvudmeny"
        >
          <div className="flex items-center overflow-x-auto pb-0.5 sm:gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white sm:px-3"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/login"
            className="ml-1 shrink-0 rounded-full bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Logga in
          </Link>
        </nav>
      </div>
    </header>
  );
}
