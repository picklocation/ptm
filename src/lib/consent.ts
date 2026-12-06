// The visitor's cookie choice, kept in this browser only (localStorage, key
// below). Analytics is the only optional category: the site runs no ads, so
// there is no advertising choice. Pure helpers, shared by the banner and the
// inline GTM script so both read the same format.
export const CONSENT_KEY = "ptm_consent";
// Bump when the categories change so everyone is asked again.
export const CONSENT_VERSION = 1;
// A saved choice is reviewed after twelve months.
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
// Dispatched on window by the footer's "Cookie settings" link.
export const OPEN_SETTINGS_EVENT = "ptm:cookie-settings";

export type ConsentChoice = { v: number; analytics: boolean; ts: number };

export function makeChoice(
  analytics: boolean,
  now = Date.now(),
): ConsentChoice {
  return { v: CONSENT_VERSION, analytics, ts: now };
}

// Returns the saved choice only if it is well formed, from the current
// version, not from the future and not older than the review period.
export function parseConsent(
  raw: string | null | undefined,
  now = Date.now(),
): ConsentChoice | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw);
    if (
      c &&
      c.v === CONSENT_VERSION &&
      typeof c.analytics === "boolean" &&
      typeof c.ts === "number" &&
      c.ts <= now + 60_000 &&
      now - c.ts < CONSENT_MAX_AGE_MS
    )
      return { v: c.v, analytics: c.analytics, ts: c.ts };
  } catch {
    /* unreadable: treat as no choice */
  }
  return null;
}

// Hostnames a Google Analytics cookie may have been set on, most specific
// first: www.pickthemap.in, pickthemap.in.
export function cookieDomains(hostname: string) {
  const parts = hostname.split(".");
  const out: string[] = [];
  for (let i = 0; i <= parts.length - 2; i++)
    out.push(parts.slice(i).join("."));
  return out;
}
