import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Topplista",
  description:
    "Se veckans och säsongens topplistor när poäng och gamification är på plats.",
  alternates: { canonical: "/topplista" },
};

export default function TopplistaPage() {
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
          Topplistor
        </h1>
        <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
          Poängmodell och vecko-/säsongsrankning — kopplas till
          gamification-regler och databas.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
