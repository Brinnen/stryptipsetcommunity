import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Stryktips-community
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/kupong"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Kupong
          </Link>
          <Link
            href="/topplista"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Topplista
          </Link>
          <Link
            href="/grupper"
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Bolag
          </Link>
          <span className="hidden h-4 w-px bg-zinc-300 sm:block dark:bg-zinc-700" aria-hidden />
          <Link
            href="/login"
            className="rounded-full border border-zinc-300 px-3 py-1.5 text-zinc-800 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Logga in
          </Link>
        </nav>
      </div>
    </header>
  );
}
