import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Bolag & grupper",
  description:
    "Skapa bolag och spela Stryktipset eller Europatipset tillsammans med vänner.",
  alternates: { canonical: "/grupper" },
};

export default function GrupperPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← Startsidan
        </Link>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Bolag &amp; grupper
        </h1>
        <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
          Skapa bolag, bjud in medlemmar och samla gemensamma strategier för
          stryktips och europatips.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
