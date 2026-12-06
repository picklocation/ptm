import test from "node:test";
import assert from "node:assert/strict";
import {
  GTM_ID,
  EU_UK_CH_REGIONS,
  consentConfig,
  gtmEnabled,
  gtmScript,
  gtmNoscript,
} from "../src/lib/gtm";
const gtmScriptText = gtmScript({});
test("the container snippet is Google's standard one for this container", () => {
  assert.equal(GTM_ID, "GTM-T93HHKJM");
  assert.match(
    gtmScriptText,
    /'gtm\.start':\s*new Date\(\)\.getTime\(\),event:'gtm\.js'/,
  );
  assert.match(
    gtmScriptText,
    /https:\/\/www\.googletagmanager\.com\/gtm\.js\?id='\+i/,
  );
  assert.match(
    gtmScriptText,
    /\(window,document,'script','dataLayer','GTM-T93HHKJM'\)/,
  );
  assert.match(gtmNoscript, /ns\.html\?id=GTM-T93HHKJM/);
  assert.match(gtmNoscript, /display:none;visibility:hidden/);
});
test("there is exactly one container and no direct GA4 tag", () => {
  assert.equal((gtmScriptText.match(/GTM-/g) || []).length, 1);
  // GA4 is configured inside the container; a second tag would double-count.
  assert.doesNotMatch(
    gtmScriptText + gtmNoscript,
    /G-X49R2L6GJ4|gtag\/js|gtag\('config'|gtag\('js'/,
  );
});
test("consent defaults run before the container loads", () => {
  const consent = gtmScriptText.indexOf("gtag('consent','default'");
  const container = gtmScriptText.indexOf("'gtm.start'");
  assert.ok(consent > 0 && consent < container);
  assert.match(gtmScriptText, /region:\["AT"/);
  for (const code of ["DE", "FR", "GB", "CH", "NO", "IS", "LI"])
    assert.ok(EU_UK_CH_REGIONS.includes(code), code);
  assert.ok(!EU_UK_CH_REGIONS.includes("IN"));
  assert.equal(new Set(EU_UK_CH_REGIONS).size, 32);
  // No ads run on the site, so ad storage is denied everywhere.
  assert.equal((gtmScriptText.match(/ad_storage:'denied'/g) || []).length, 2);
});
test("consent is configurable and does not assume EU rules everywhere", () => {
  assert.deepEqual(consentConfig({}), {
    analytics: "granted",
    regions: EU_UK_CH_REGIONS,
  });
  // India-only audience: no regional rule at all.
  const none = gtmScript({ GTM_CONSENT_DENIED_REGIONS: "none" });
  assert.doesNotMatch(none, /region:/);
  assert.match(none, /analytics_storage:'granted'/);
  // Custom list, normalised.
  assert.deepEqual(
    consentConfig({ GTM_CONSENT_DENIED_REGIONS: "de, fr ,bad!,GB" }).regions,
    ["DE", "FR", "GB"],
  );
  // Everything denied until a banner grants it.
  const denied = gtmScript({ GTM_ANALYTICS_DEFAULT: "denied" });
  assert.match(denied, /analytics_storage:'denied'/);
  assert.doesNotMatch(denied, /analytics_storage:'granted'|region:/);
  // Ads are denied in every configuration.
  for (const text of [none, denied, gtmScriptText])
    assert.doesNotMatch(text, /ad_storage:'granted'/);
});
test("the staff area is skipped", () => {
  const skip = gtmScriptText.split("\n")[1];
  const test = new RegExp(
    skip.match(/\/(.*)\/\.test/)![1].replace(/\\\//g, "/"),
  );
  for (const path of [
    "/adminportal",
    "/adminportal/login",
    "/admin",
    "/admin/logout",
  ])
    assert.ok(test.test(path), path);
  for (const path of [
    "/",
    "/holidays",
    "/europe-road-trips/euro-drive",
    "/administration",
  ])
    assert.ok(!test.test(path), path);
});
test("it loads on the live site only unless switched on", () => {
  const keep = { ...process.env };
  try {
    delete process.env.GTM_ENABLED;
    delete process.env.VERCEL_ENV;
    assert.equal(gtmEnabled(), false);
    process.env.VERCEL_ENV = "preview";
    assert.equal(gtmEnabled(), false);
    process.env.VERCEL_ENV = "production";
    assert.equal(gtmEnabled(), true);
    process.env.VERCEL_ENV = "preview";
    process.env.GTM_ENABLED = "true";
    assert.equal(gtmEnabled(), true);
  } finally {
    process.env = keep;
  }
});
