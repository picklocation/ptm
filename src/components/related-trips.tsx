import Link from "next/link";
import type { RelatedLink } from "@/lib/related";

// Plain links to sibling packages. No prices, no new card style.
export function RelatedTrips({ links }: { links: RelatedLink[] }) {
  if (!links.length) return null;
  return (
    <section className="detail-section">
      <h2>Other durations and options</h2>
      <ul className="related-trips">
        {links.map((l) => (
          <li key={l.href}>
            <Link className="text-link" href={l.href}>
              {l.title}
              {l.meta && ` · ${l.meta}`}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
