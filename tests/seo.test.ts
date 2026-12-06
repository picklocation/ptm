import test from "node:test";
import assert from "node:assert/strict";
import {
  robotsRules,
  sitemapEntries,
  SITEMAP_PAGES,
  BLOCKED_PATHS,
} from "../src/lib/seo";
import type { Content } from "../src/lib/types";

const item = (slug: string, kind: Content["kind"], demo: boolean) =>
  ({
    slug,
    kind,
    demo,
    status: "published",
    updatedAt: "2026-12-01",
  }) as Content;

test("robots.txt lets Google crawl the live site and keeps staff areas out", () => {
  const live = robotsRules({ VERCEL_ENV: "production" }) as {
    allow?: string;
    disallow: string[];
  };
  assert.equal(live.allow, "/");
  for (const p of ["/admin", "/adminportal", "/api", "/preview"])
    assert.ok(live.disallow.includes(p), p);
  assert.deepEqual(live.disallow, BLOCKED_PATHS);
});
test("robots.txt is not affected by the samples switch and blocks non-live builds", () => {
  for (const env of [{ VERCEL_ENV: "preview" }, {}])
    assert.deepEqual(robotsRules(env), { userAgent: "*", disallow: "/" });
});
test("the sitemap lists main pages and real packages, never samples", () => {
  const urls = sitemapEntries(
    "https://www.pickthemap.in",
    [
      item("discover-europe", "road-trip", false),
      item("georgia-4d-3n", "holiday", false),
      item("goa-coastal-break", "holiday", true),
      item("bali", "destination", true),
      item("kerala", "destination", false),
    ],
    [],
  ).map((e) => e.url);
  for (const u of [
    "https://www.pickthemap.in/",
    "https://www.pickthemap.in/about",
    "https://www.pickthemap.in/international-trips",
    "https://www.pickthemap.in/europe-road-trips/discover-europe",
    "https://www.pickthemap.in/holidays/georgia-4d-3n",
    "https://www.pickthemap.in/destinations/kerala",
  ])
    assert.ok(urls.includes(u), u);
  assert.ok(!urls.some((u) => /goa-coastal-break|\/bali$/.test(u)));
  assert.equal(new Set(urls).size, urls.length);
});
test("no staff, API, duplicate or unlinked pages are listed", () => {
  const urls = sitemapEntries("https://x.in", [], []).map((e) => e.url);
  assert.ok(
    !urls.some((u) =>
      /admin|\/api|preview|kerala-resorts|south-asia|resorts-and-stays/.test(u),
    ),
  );
  assert.equal(SITEMAP_PAGES.length, urls.length);
});
test("Resorts & Stays pages are listed only once a verified stay exists", () => {
  const urls = sitemapEntries("https://x.in", [], ["wayanad"]).map(
    (e) => e.url,
  );
  assert.ok(urls.includes("https://x.in/resorts-and-stays"));
  assert.ok(urls.includes("https://x.in/resorts-and-stays/wayanad"));
});

test("Hide from search is separate from the sample flag", async () => {
  const { contentRobots } = await import("../src/lib/seo");
  assert.equal(contentRobots(item("a", "holiday", false)), undefined);
  assert.deepEqual(contentRobots({ demo: true }), {
    index: false,
    follow: false,
  });
  assert.deepEqual(contentRobots({ hideFromSearch: true }), {
    index: false,
    follow: true,
  });
  // A sample that is also hidden keeps the stricter sample behaviour.
  assert.deepEqual(contentRobots({ demo: true, hideFromSearch: true }), {
    index: false,
    follow: false,
  });
});
test("hidden records are left out of the sitemap, others stay", () => {
  const hidden = {
    ...item("georgia-5d-4n", "holiday", false),
    hideFromSearch: true,
  } as Content;
  const urls = sitemapEntries(
    "https://x.in",
    [hidden, item("georgia-4d-3n", "holiday", false)],
    [],
  ).map((e) => e.url);
  assert.ok(!urls.some((u) => u.includes("georgia-5d-4n")));
  assert.ok(urls.includes("https://x.in/holidays/georgia-4d-3n"));
});
test("the flag survives validation and works for every kind", async () => {
  const { contentSchema } = await import("../src/lib/validation");
  const { seedContent } = await import("../src/lib/seed-data");
  for (const kind of [
    "holiday",
    "road-trip",
    "destination",
    "resort",
  ] as const) {
    const base = seedContent.find((x) => x.kind === kind)!;
    const parsed = contentSchema.parse({ ...base, hideFromSearch: true });
    assert.equal(parsed.hideFromSearch, true, kind);
    assert.equal(contentSchema.parse(base).hideFromSearch, undefined, kind);
    assert.deepEqual(await contentRobotsFor(parsed), {
      index: false,
      follow: !base.demo,
    });
  }
});
async function contentRobotsFor(c: {
  demo: boolean;
  hideFromSearch?: boolean;
}) {
  return (await import("../src/lib/seo")).contentRobots(c);
}
test("a stay listing is hidden by its destination record, samples included", async () => {
  const { stayDestinationHidden } = await import("../src/lib/stays");
  const rec = (over: object) =>
    ({
      kind: "destination",
      status: "published",
      slug: "munnar",
      hideFromSearch: true,
      demo: true,
      ...over,
    }) as Content;
  assert.equal(stayDestinationHidden([rec({})], "munnar"), true);
  assert.equal(
    stayDestinationHidden([rec({ slug: "kolukkumalai" })], "kulukkumala"),
    true,
  );
  assert.equal(
    stayDestinationHidden([rec({ hideFromSearch: false })], "munnar"),
    false,
  );
  assert.equal(stayDestinationHidden([rec({})], "ooty"), false);
});

test("core page titles and descriptions are within search limits and unique", async () => {
  const { PAGE_SEO, HOME_SEO, PLAN_SEO, STAY_LISTING_SEO } =
    await import("../src/lib/seo");
  const all = [
    ...Object.values(PAGE_SEO),
    HOME_SEO,
    PLAN_SEO,
    ...Object.entries(STAY_LISTING_SEO).map(([k, d]) => ({
      title: k,
      description: d,
    })),
  ];
  for (const p of Object.values(PAGE_SEO).concat(HOME_SEO, PLAN_SEO)) {
    assert.ok(p.title.length <= 62, p.title);
    assert.match(p.title, /PickTheMap/);
  }
  for (const p of all) assert.ok(p.description.length <= 155, p.description);
  assert.equal(new Set(all.map((p) => p.description)).size, all.length);
  assert.equal(Object.keys(PAGE_SEO).length, 8);
});
test("the Europe description states only facts about the packages", async () => {
  const { PAGE_SEO } = await import("../src/lib/seo");
  const d = PAGE_SEO["europe-road-trips"].description;
  assert.doesNotMatch(d, /Paris|loop/i);
  assert.match(d, /DISCOVER Europe \(7 days\)/);
  assert.match(d, /Euro Drive \(11 days\)/);
});
test("pageMeta gives an absolute title, canonical and the existing share image", async () => {
  const { pageMeta, SHARE_IMAGE } = await import("../src/lib/seo");
  const m = pageMeta({
    title: "T | PickTheMap",
    description: "D",
    path: "/x",
  }) as any;
  assert.deepEqual(m.title, { absolute: "T | PickTheMap" });
  assert.equal(m.alternates.canonical, "/x");
  assert.equal(m.openGraph.images[0].url, "/images/places/alleppey.webp");
  assert.equal(SHARE_IMAGE.url, "/images/places/alleppey.webp");
  assert.equal(m.openGraph.locale, "en_IN");
  assert.equal(m.twitter.card, "summary_large_image");
});
test("the share image is a real file in the site", async () => {
  const { existsSync } = await import("node:fs");
  assert.ok(existsSync("public/images/places/alleppey.webp"));
});
