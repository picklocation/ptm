// Google Tag Manager. This is the only Google tracking code on the site:
// Google Analytics 4 (G-X49R2L6GJ4) is added inside the GTM container, not
// here, so it is never counted twice. Do not add gtag.js or a GA4 tag to the
// pages as well.
export const GTM_ID = "GTM-T93HHKJM";

// The site has no cookie banner. Until one exists, analytics storage is denied
// by default for the European Economic Area, the UK and Switzerland (Google
// Consent Mode v2), and granted elsewhere. Ads storage is denied everywhere
// because the site runs no ads. When a banner is added, it must call
// gtag('consent', 'update', ...) and this default should gain wait_for_update.
export const CONSENT_DENIED_REGIONS = [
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

// Loaded on the live site only, so previews, local runs and builds never send
// data to the analytics property. Set GTM_ENABLED=true to test elsewhere.
export const gtmEnabled = () =>
  process.env.GTM_ENABLED === "true" || process.env.VERCEL_ENV === "production";

// One inline script, run as early as possible in <head>: consent defaults
// first, then Google's standard container snippet. The staff area is skipped
// because its pages show customers' names, phone numbers and emails.
export const gtmScript = `(function(){
if(/^\\/admin(portal)?(\\/|$)/.test(location.pathname))return;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_DENIED_REGIONS)}});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
})();`;

// Google's <noscript> fallback, placed straight after the opening <body> tag.
export const gtmNoscript = `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
