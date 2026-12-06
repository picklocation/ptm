import test from "node:test";
import assert from "node:assert/strict";
import {
  GTM_ID,
  CONSENT_DENIED_REGIONS,
  gtmEnabled,
  gtmScript,
  gtmNoscript,
} from "../src/lib/gtm";
test("the container snippet is Google's standard one for this container", () => {
  assert.equal(GTM_ID, "GTM-T93HHKJM");
  assert.match(
    gtmScript,
    /'gtm\.start':\s*new Date\(\)\.getTime\(\),event:'gtm\.js'/,
  );
  assert.match(
    gtmScript,
    /https:\/\/www\.googletagmanager\.com\/gtm\.js\?id='\+i/,
  );
  assert.match(
    gtmScript,
    /\(window,document,'script','dataLayer','GTM-T93HHKJM'\)/,
  );
  assert.match(gtmNoscript, /ns\.html\?id=GTM-T93HHKJM/);
  assert.match(gtmNoscript, /display:none;visibility:hidden/);
});
test("there is exactly one container and no direct GA4 tag", () => {
  assert.equal((gtmScript.match(/GTM-/g) || []).length, 1);
  // GA4 is configured inside the container; a second tag would double-count.
  assert.doesNotMatch(
    gtmScript + gtmNoscript,
    /G-X49R2L6GJ4|gtag\/js|gtag\('config'|gtag\('js'/,
  );
});
test("consent defaults run before the container loads", () => {
  const consent = gtmScript.indexOf("gtag('consent','default'");
  const container = gtmScript.indexOf("'gtm.start'");
  assert.ok(consent > 0 && consent < container);
  assert.match(gtmScript, /region:\["AT"/);
  for (const code of ["DE", "FR", "GB", "CH", "NO", "IS", "LI"])
    assert.ok(CONSENT_DENIED_REGIONS.includes(code), code);
  assert.ok(!CONSENT_DENIED_REGIONS.includes("IN"));
  assert.equal(new Set(CONSENT_DENIED_REGIONS).size, 32);
  // No ads run on the site, so ad storage is denied everywhere.
  assert.equal((gtmScript.match(/ad_storage:'denied'/g) || []).length, 2);
});
test("the staff area is skipped", () => {
  const skip = gtmScript.split("\n")[1];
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
