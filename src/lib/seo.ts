// Search-engine rules in one place so robots.txt, the sitemap and the page
// tags agree. Sample ("demo") records are never listed and keep their own
// noindex on their detail pages; showing samples no longer blocks the site.
import type { Content } from "./types";
import { paths } from "./types";

// Robots tag for a record's own page. Samples keep their original strict
// noindex, nofollow. "Hide from search" is separate: noindex but links are
// still followed. Returns undefined when the page may be indexed.
export function contentRobots(item?: {
  demo?: boolean;
  hideFromSearch?: boolean;
}) {
  if (item?.demo) return { index: false, follow: false };
  if (item?.hideFromSearch) return { index: false, follow: true };
  return undefined;
}

export const BLOCKED_PATHS = ["/admin", "/adminportal", "/api", "/preview"];

// Only the live site is crawlable; previews, local runs and builds are not.
export const isProduction = (
  env: Record<string, string | undefined> = process.env,
) => env.VERCEL_ENV === "production";

export function robotsRules(
  env: Record<string, string | undefined> = process.env,
) {
  return isProduction(env)
    ? { userAgent: "*", allow: "/", disallow: BLOCKED_PATHS }
    : { userAgent: "*", disallow: "/" };
}

// Fixed pages worth listing. /south-asia (no navigation link) and
// /kerala-resorts (duplicate of Resorts & Stays) are left out on purpose.
export const SITEMAP_PAGES = [
  "",
  "about",
  "contact",
  "faqs",
  "plan-my-trip",
  "holidays",
  "international-trips",
  "domestic-trips",
  "europe-road-trips",
  "south-india",
  "visa-free-destinations",
  "destinations",
];

// items: published public records. Samples are excluded, so a detail page is
// listed exactly when it is indexable. staySlugs: verified stay destinations;
// the Resorts & Stays pages are listed only when there is at least one.
export function sitemapEntries(
  base: string,
  items: Content[],
  staySlugs: string[],
) {
  return [
    ...SITEMAP_PAGES.map((p) => ({ url: `${base}/${p}` })),
    ...(staySlugs.length
      ? [
          { url: `${base}/resorts-and-stays` },
          ...staySlugs.map((s) => ({ url: `${base}/resorts-and-stays/${s}` })),
        ]
      : []),
    ...items
      .filter((x) => !x.demo && !x.hideFromSearch && x.status === "published")
      .map((x) => ({
        url: `${base}/${paths[x.kind]}/${x.slug}`,
        lastModified: x.updatedAt,
      })),
  ];
}
