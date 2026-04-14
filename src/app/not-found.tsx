import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Sidan hittades inte",
  description: "Sidan du letar efter finns inte längre eller har flyttats.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          Vi hittar inte sidan
        </h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Kontrollera adressen eller gå tillbaka till startsidan. Om du följde
          en länk hit som borde fungera får du gärna rapportera det.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/"
            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Till startsidan
          </Link>
          <Link
            href="/kupong"
            className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
          >
            Öppna kupongen
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
