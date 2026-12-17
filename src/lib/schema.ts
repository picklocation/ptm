// Basic site-level structured data. Only details already public on the site:
// name, URL, logo, and the WhatsApp number shown in the footer. No prices,
// ratings, reviews, email or address.
export function siteSchema(
  origin: string,
  whatsapp: string,
  profiles: string[],
) {
  const digits = whatsapp.replace(/\D/g, "");
  const org: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: "PickTheMap",
    url: origin,
    logo: `${origin}/images/pickthemap-icon.png`,
  };
  if (digits.length >= 8)
    org.contactPoint = [
      {
        "@type": "ContactPoint",
        telephone: `+${digits}`,
        contactType: "customer service",
      },
    ];
  const sameAs = profiles.filter((u) => /^https:\/\//.test(u));
  if (sameAs.length) org.sameAs = sameAs;
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "PickTheMap",
        url: origin,
        publisher: { "@id": `${origin}/#organization` },
      },
    ],
  };
}

// Escape "<" so the JSON cannot close the script tag.
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
