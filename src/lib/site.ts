/** Kanonisk bas-URL för SEO (sätt NEXT_PUBLIC_SITE_URL i Vercel). */
export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://stryptipsetcommunity.vercel.app"
  );
}
