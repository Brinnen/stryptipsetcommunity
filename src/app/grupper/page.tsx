import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function GrupperPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← Startsidan
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Bolag & grupper
        </h1>
        <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">
          Skapa bolag, bjud in medlemmar och samla gemensamma strategier för
          stryktips och europatips.
        </p>
      </main>
    </div>
  );
}
