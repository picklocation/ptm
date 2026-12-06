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
