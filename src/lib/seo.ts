// Search-engine rules in one place so robots.txt, the sitemap and the page
// tags agree. Sample ("demo") records are never listed and keep their own
// noindex on their detail pages; showing samples no longer blocks the site.
import type { Metadata } from "next";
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

// Default share image: an existing photograph already on the site.
export const SHARE_IMAGE = {
  url: "/images/places/alleppey.webp",
  width: 1600,
  height: 900,
  alt: "Houseboat on the palm-lined backwaters of Kerala",
};

// Title, description, canonical and share tags for one page. `title` is the
// full title as it should appear (suffix included). A page that sets its own
// openGraph replaces the layout's, so the image is repeated here.
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      siteName: "PickTheMap",
      locale: "en_IN",
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [SHARE_IMAGE.url],
    },
  };
}

// Search titles and descriptions for the core and collection pages.
export const PAGE_SEO: Record<string, { title: string; description: string }> =
  {
    about: {
      title: "About PickTheMap | Holidays Planned Around You",
      description:
        "PickTheMap plans custom holidays for Indian travellers: international escapes, Europe road trips and Kerala stays shaped around what matters to you.",
    },
    contact: {
      title: "Contact PickTheMap | Tell Us Your Next Trip",
      description:
        "Share a destination, your dates or just an idea. Send a trip enquiry or message PickTheMap on WhatsApp and we\u2019ll reply with a personal quote.",
    },
    faqs: {
      title: "Travel Questions Answered | PickTheMap FAQs",
      description:
        "Answers on custom itineraries, enquiries, quotes and how PickTheMap plans your holiday, before you commit to anything.",
    },
    "international-trips": {
      title: "International Holiday Packages from India | PickTheMap",
      description:
        "Custom international holidays for Indian travellers, from Georgia and Azerbaijan to Southeast Asia and Europe. Choose a place and we plan the way.",
    },
    "domestic-trips": {
      title: "India Holiday Packages | Kashmir, Kerala & More | PickTheMap",
      description:
        "Custom India holidays, from Kashmir\u2019s snow trails to Kerala\u2019s backwaters and Rajasthan\u2019s palaces, planned around your dates, pace and group.",
    },
    "europe-road-trips": {
      title: "Europe Self-Drive Road Trip Packages | PickTheMap",
      description:
        "Scenic Europe self-drive journeys with routes, stays and transport arranged. See DISCOVER Europe (7 days) and Euro Drive (11 days).",
    },
    "south-india": {
      title: "South India Holiday Packages | PickTheMap",
      description:
        "Misty hill stations, tea estates and backwaters: plan Munnar, Wayanad, Ooty, Kodaikanal and Vagamon at an unhurried pace, with stays arranged for you.",
    },
    "visa-free-destinations": {
      title: "Visa-Free Countries for Indian Passport Holders | PickTheMap",
      description:
        "Destinations Indian passport holders can visit without a prior visa or on a free visa, with entry conditions explained and a last-checked date.",
    },
  };
export const HOME_SEO = {
  title: "PickTheMap | Custom Holidays & Europe Road Trips from India",
  description:
    "Pick the place, we\u2019ll plan the way. Personalised international and India holidays, Europe self-drive trips and Kerala stays, with a quote made for you.",
};
export const PLAN_SEO = {
  title: "Plan Your Trip | Request a Personalised Quote | PickTheMap",
  description:
    "Tell us where you\u2019d like to go and when. PickTheMap replies with a personalised itinerary and quote. Sending an enquiry does not confirm a booking.",
};
// Descriptions written from the properties published on each listing page.
export const STAY_LISTING_SEO: Record<string, string> = {
  wayanad:
    "Resorts and stays in Wayanad: tree houses, glamping domes, pool villas and family resorts. Share your dates and PickTheMap confirms rates and availability.",
  munnar:
    "A hut-style family resort with valley-view rooms and a pool near Munnar\u2019s tea country. Share your dates and PickTheMap confirms availability and your rate.",
  vagamon:
    "A-frame cabins with an infinity pool above Vagamon\u2019s meadows and valleys. Share your dates and PickTheMap confirms availability and your rate.",
  ooty: "A hillside resort above Ketti Valley, between Ooty and Coonoor, with mountain-view balconies. Tell us your dates and we confirm availability and your rate.",
  kodaikanal:
    "A two-bedroom A-frame wood cabin with a private deck in the hills outside Kodaikanal, breakfast included. Tell us your dates for a personal quote.",
  vattavada:
    "A large homestay near Vattavada with 10 bedrooms and 18 beds, for single rooms or the full cottage for groups. Tell us your dates for a quote.",
};
