import test from "node:test";
import assert from "node:assert/strict";
import { relatedTrips } from "../src/lib/related";
import { siteSchema, jsonLd } from "../src/lib/schema";
import config from "../next.config";
import type { Content } from "../src/lib/types";

const c = (o: Partial<Content>) =>
  ({ kind: "holiday", demo: false, days: 4, nights: 3, ...o }) as Content;
const all = [
  c({ slug: "georgia-5d-4n", title: "G5", days: 5, nights: 4 }),
  c({ slug: "georgia-4d-3n", title: "G4" }),
  c({ slug: "georgia-6d-5n", title: "G6", days: 6, hideFromSearch: true }),
  c({ slug: "georgia-7d-6n", title: "Sample", demo: true, days: 7 }),
  c({ slug: "azerbaijan-4d-3n", title: "A4" }),
  c({ slug: "bali-4d-3n", title: "Bali" }),
  c({ kind: "road-trip", slug: "discover-europe", title: "DE", days: 7 }),
  c({ kind: "road-trip", slug: "euro-drive", title: "ED", days: 11 }),
];
const find = (s: string) => all.find((x) => x.slug === s)!;

test("Georgia siblings: same country, sorted, hidden kept, samples dropped", () => {
  const r = relatedTrips(find("georgia-5d-4n"), all);
  assert.deepEqual(
    r.map((x) => x.title),
    ["G4", "G6"],
  );
  assert.equal(r[0].href, "/holidays/georgia-4d-3n");
});
test("unrelated packages get no links", () => {
  assert.equal(relatedTrips(find("bali-4d-3n"), all).length, 0);
  assert.equal(relatedTrips(find("azerbaijan-4d-3n"), all).length, 0);
});
test("Europe pair links both ways", () => {
  assert.equal(
    relatedTrips(find("euro-drive"), all)[0].href,
    "/europe-road-trips/discover-europe",
  );
  assert.equal(
    relatedTrips(find("discover-europe"), all)[0].href,
    "/europe-road-trips/euro-drive",
  );
});
test("site schema is valid, price-free and escapes", () => {
  const raw = jsonLd(
    siteSchema("https://www.pickthemap.in", "917902220044", []),
  );
  const d = JSON.parse(raw);
  assert.equal(d["@graph"].length, 2);
  assert.equal(
    d["@graph"][0].logo,
    "https://www.pickthemap.in/images/pickthemap-icon.png",
  );
  assert.equal(d["@graph"][0].contactPoint[0].telephone, "+917902220044");
  assert.equal(d["@graph"][0].sameAs, undefined);
  assert.doesNotMatch(raw, /price|email|address|rating/i);
  assert.ok(!jsonLd({ a: "</script>" }).includes("<"));
});
test("kerala redirects are permanent", async () => {
  const r = await config.redirects!();
  const k = r.filter((x) => x.source.startsWith("/kerala-resorts"));
  assert.equal(k.length, 2);
  assert.ok(k.every((x) => x.permanent === true));
});
test("social profiles become sameAs, non-https dropped", () => {
  const d = siteSchema("https://www.pickthemap.in", "917902220044", [
    "https://www.instagram.com/pickthemap/",
    "",
    "http://insecure.example",
    "https://www.threads.com/@pickthemap",
  ]);
  assert.deepEqual((d["@graph"][0] as { sameAs: string[] }).sameAs, [
    "https://www.instagram.com/pickthemap/",
    "https://www.threads.com/@pickthemap",
  ]);
});
