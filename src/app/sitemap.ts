import type { MetadataRoute } from "next";
import { publicContent } from "@/lib/store";
import { stayDestinationsWithStays } from "@/lib/stays";
import { sitemapEntries } from "@/lib/seo";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const items = await publicContent();
  return sitemapEntries(base, items, stayDestinationsWithStays(items));
}
