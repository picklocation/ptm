// Google Tag Manager. This is the only Google tracking code on the site:
// Google Analytics 4 (G-X49R2L6GJ4) is added inside the GTM container, not
// here, so it is never counted twice. Do not add gtag.js or a GA4 tag to the
// pages as well.
import { CONSENT_KEY, CONSENT_VERSION, CONSENT_MAX_AGE_MS } from "./consent";

export const GTM_ID = "GTM-T93HHKJM";

// Consent is configurable by environment variable, so it can follow the
// law that applies to the audience rather than one fixed rule:
//   GTM_ANALYTICS_DEFAULT        "granted" (default) or "denied": the analytics
//                                 storage default for visitors everywhere.
//   GTM_CONSENT_DENIED_REGIONS   Comma-separated ISO country/region codes where
//                                 analytics storage starts denied even when the
//                                 default is "granted". Unset = the European
//                                 Economic Area, the UK and Switzerland, which
//                                 require opt-in consent. "none" = no regions.
// Ads storage is denied everywhere because the site runs no ads. The cookie
// banner (src/components/cookie-consent.tsx) sends the visitor's choice with
// gtag('consent','update',...) and saves it (src/lib/consent.ts); the script
// below re-applies a saved choice before the container loads, so a returning
// visitor's choice always beats the regional default.
export const EU_UK_CH_REGIONS = [
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IS",
  "IE",
  "IT",
  "LV",
  "LI",
  "LT",
  "LU",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "GB",
  "CH",
];

export type ConsentConfig = {
  analytics: "granted" | "denied";
  regions: string[];
};

export function consentConfig(
  env: Record<string, string | undefined> = process.env,
): ConsentConfig {
  const analytics =
    env.GTM_ANALYTICS_DEFAULT?.trim().toLowerCase() === "denied"
      ? "denied"
      : "granted";
  const raw = env.GTM_CONSENT_DENIED_REGIONS?.trim();
  const regions =
    raw === undefined || raw === ""
      ? EU_UK_CH_REGIONS
      : raw.toLowerCase() === "none"
        ? []
        : raw
            .split(",")
            .map((c) => c.trim().toUpperCase())
            .filter((c) => /^[A-Z]{2}(-[A-Z0-9]{1,3})?$/.test(c));
  return { analytics, regions: analytics === "denied" ? [] : regions };
}

// Loaded on the live site only, so previews, local runs and builds never send
// data to the analytics property. Set GTM_ENABLED=true to test elsewhere.
export const gtmEnabled = () =>
  process.env.GTM_ENABLED === "true" || process.env.VERCEL_ENV === "production";

// One inline script, run as early as possible in <head>: consent defaults
// first, then Google's standard container snippet. The staff area is skipped
// because its pages show customers' names, phone numbers and emails.
export function gtmScript(
  env: Record<string, string | undefined> = process.env,
) {
  const { analytics, regions } = consentConfig(env);
  const base =
    "ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'";
  const regional = regions.length
    ? `gtag('consent','default',{${base},analytics_storage:'denied',region:${JSON.stringify(regions)}});\n`
    : "";
  return `(function(){
if(/^\\/admin(portal)?(\\/|$)/.test(location.pathname))return;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
${regional}gtag('consent','default',{${base},analytics_storage:'${analytics}'});
try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v===${CONSENT_VERSION}&&typeof c.analytics==='boolean'&&typeof c.ts==='number'&&c.ts<=Date.now()+60000&&Date.now()-c.ts<${CONSENT_MAX_AGE_MS})gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied'});}catch(e){}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
})();`;
}

// Google's <noscript> fallback, placed straight after the opening <body> tag.
export const gtmNoscript = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
