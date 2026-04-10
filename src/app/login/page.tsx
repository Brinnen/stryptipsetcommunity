import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Logga in",
  description: "Logga in på Stryktips-community för att spara kuponger och följa topplistor.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <SiteHeader />
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← Startsidan
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Logga in
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Koppla hit Supabase Auth (e-post, magic link eller OAuth) när du är
          redo.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
