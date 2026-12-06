import type { MetadataRoute } from "next";
import { publicContent, catalogueState } from "@/lib/store";
import { stayDestinationsWithStays, stayDestinationHidden } from "@/lib/stays";
import { sitemapEntries } from "@/lib/seo";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const items = await publicContent();
  const all = (await catalogueState()).items;
  return sitemapEntries(
    base,
    items,
    stayDestinationsWithStays(items).filter(
      (slug) => !stayDestinationHidden(all, slug),
    ),
  );
}
