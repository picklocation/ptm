import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {
  CONSENT_KEY,
  CONSENT_MAX_AGE_MS,
  makeChoice,
  parseConsent,
  cookieDomains,
} from "../src/lib/consent";
import { gtmScript } from "../src/lib/gtm";

test("a saved choice round-trips and expires", () => {
  const now = 1_800_000_000_000;
  const yes = makeChoice(true, now);
  assert.deepEqual(parseConsent(JSON.stringify(yes), now + 1000), yes);
  assert.equal(
    parseConsent(JSON.stringify(yes), now + CONSENT_MAX_AGE_MS),
    null,
  );
  assert.equal(
    parseConsent(JSON.stringify(makeChoice(false, now)), now)?.analytics,
    false,
  );
});
test("bad, old-version or future values count as no choice", () => {
  const now = 1_800_000_000_000;
  for (const raw of [
    null,
    "",
    "not json",
    "{}",
    JSON.stringify({ v: 99, analytics: true, ts: now }),
    JSON.stringify({ v: 1, analytics: "yes", ts: now }),
    JSON.stringify({ v: 1, analytics: true, ts: now + 10 * 60_000 }),
  ])
    assert.equal(parseConsent(raw, now), null, String(raw));
});
test("cookie domains cover www and the bare domain", () => {
  assert.deepEqual(cookieDomains("www.pickthemap.in"), [
    "www.pickthemap.in",
    "pickthemap.in",
  ]);
  assert.deepEqual(cookieDomains("localhost"), []);
});

// Run the real inline script against a fake browser and read the dataLayer.
function run(env: Record<string, string>, stored: string | null, path = "/") {
  const dataLayer: unknown[] = [];
  const win: Record<string, unknown> = { dataLayer };
  const inserted: string[] = [];
  const doc = {
    getElementsByTagName: () => [
      {
        parentNode: {
          insertBefore: (n: { src: string }) => inserted.push(n.src),
        },
      },
    ],
    createElement: () => ({}),
  };
  const ctx = vm.createContext({
    window: win,
    document: doc,
    location: { pathname: path },
    localStorage: {
      getItem: (k: string) => {
        if (stored === "THROW") throw new Error("blocked");
        return k === CONSENT_KEY ? stored : null;
      },
    },
    dataLayer,
    Date,
    JSON,
  });
  vm.runInContext(gtmScript(env), ctx);
  const consent = dataLayer
    .map((a) => Array.from(a as ArrayLike<unknown>))
    .filter((a) => a[0] === "consent");
  return { consent, dataLayer, inserted };
}
test("with no saved choice only the regional defaults are sent", () => {
  const { consent, inserted } = run({}, null);
  assert.deepEqual(
    consent.map((c) => c[1]),
    ["default", "default"],
  );
  assert.equal(inserted.length, 1);
});
test("a saved Accept is applied before the container loads", () => {
  const { consent, dataLayer } = run({}, JSON.stringify(makeChoice(true)));
  assert.equal(consent.at(-1)![1], "update");
  assert.deepEqual(JSON.parse(JSON.stringify(consent.at(-1)![2])), {
    analytics_storage: "granted",
  });
  const update = dataLayer.findIndex(
    (a) => Array.from(a as ArrayLike<unknown>)[1] === "update",
  );
  const start = dataLayer.findIndex(
    (a) => (a as { event?: string }).event === "gtm.js",
  );
  assert.ok(update >= 0 && update < start);
});
test("a saved Reject is applied even where the default is granted", () => {
  const { consent } = run({}, JSON.stringify(makeChoice(false)));
  assert.deepEqual(JSON.parse(JSON.stringify(consent.at(-1)![2])), {
    analytics_storage: "denied",
  });
});
test("expired or unreadable storage falls back to the defaults", () => {
  const old = { ...makeChoice(true), ts: Date.now() - CONSENT_MAX_AGE_MS - 1 };
  assert.equal(run({}, JSON.stringify(old)).consent.length, 2);
  assert.equal(run({}, "THROW").consent.length, 2);
});
test("the script still loads exactly one container and skips admin", () => {
  assert.equal(run({}, null).inserted.length, 1);
  assert.equal(run({}, null, "/adminportal/login").dataLayer.length, 0);
});
