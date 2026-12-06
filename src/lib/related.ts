import { paths, type Content } from "./types";

// Sibling packages that visitors can compare. Matching is deliberately narrow:
// Georgia and Azerbaijan duration variants (same slug prefix), and the two
// Europe packages. Hidden-from-search pages stay listed for visitors; only
// sample (demo) records are excluded. No prices are used.
const DURATION_SLUG = /^(georgia|azerbaijan)-\d+d-\d+n$/;
const EUROPE_PAIR = ["discover-europe", "euro-drive"];

export type RelatedLink = { title: string; href: string; meta: string };

export function relatedTrips(item: Content, all: Content[]): RelatedLink[] {
  let siblings: Content[] = [];
  const match = DURATION_SLUG.exec(item.slug);
  if (item.kind === "holiday" && match) {
    siblings = all.filter(
      (x) =>
        x.kind === "holiday" &&
        x.slug !== item.slug &&
        x.slug.startsWith(`${match[1]}-`) &&
        DURATION_SLUG.test(x.slug),
    );
  } else if (item.kind === "road-trip" && EUROPE_PAIR.includes(item.slug)) {
    siblings = all.filter(
      (x) =>
        x.kind === "road-trip" &&
        x.slug !== item.slug &&
        EUROPE_PAIR.includes(x.slug),
    );
  }
  return siblings
    .filter((x) => !x.demo)
    .sort((a, b) => a.days - b.days)
    .map((x) => ({
      title: x.title,
      href: `/${paths[x.kind]}/${x.slug}`,
      meta: x.days > 0 ? `${x.days} days · ${x.nights} nights` : "",
    }));
}
