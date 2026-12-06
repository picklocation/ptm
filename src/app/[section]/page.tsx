import { pageMeta, PAGE_SEO } from "@/lib/seo";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { publicContent, settings } from "@/lib/store";
import { Catalogue } from "@/components/catalogue";
import { visaGuides } from "@/lib/visa-guides";
import { southIndiaLocations } from "@/lib/south-india";
import { Footer } from "@/components/footer";
import { PolicyText } from "@/components/policy-text";
import { PhotoCredits } from "@/components/photo-credits";
import { legalDefaults, type PolicyKey } from "@/lib/legal-defaults";
import { CatalogueStatus } from "@/components/catalogue-status";
import { inCollection, collectionOptions } from "@/lib/classification";
const catalogues: Record<
  string,
  { kind: string; title: string; description: string }
> = {
  "south-asia": {
    kind: "holiday",
    title: "South Asia",
    description:
      "Explore holidays across South Asia, with routes and stays tailored to you.",
  },
  "south-india": {
    kind: "destination",
    title: "South India",
    description:
      "Misty hill stations, tea estates, backwaters and the coast: Munnar, Wayanad, Ooty, Kodaikanal and Vagamon, planned at an unhurried pace.",
  },
  "international-trips": {
    kind: "holiday",
    title: "International trips",
    description:
      "Holidays beyond India, shaped around how you like to travel: Georgia and Azerbaijan, Southeast Asia, South Asia and Europe, with the pace and the stays planned for you.",
  },
  "domestic-trips": {
    kind: "holiday",
    title: "Discover more of India",
    description:
      "Snow-lined valleys in Kashmir, palaces in Rajasthan, backwaters in Kerala and the hills in between, each journey planned around your dates and your pace.",
  },
  "resorts-and-villas": {
    kind: "resort",
    title: "Resorts & Stays",
    description:
      "Find your kind of downtime. Budget-friendly escapes, family stays and quiet places for two.",
  },
  "visa-free-destinations": {
    kind: "holiday",
    title: "Visa-Free-destinations",
    description:
      "Where Indian passport holders can travel without a prior visa or on a free visa. Entry conditions are explained for each country, and rules change, so note the date we last checked.",
  },
  holidays: {
    kind: "holiday",
    title: "Find your next great story.",
    description:
      "A little inspiration for your next escape. Every journey can be made your own.",
  },
  "europe-road-trips": {
    kind: "road-trip",
    title: "Take the scenic route.",
    description:
      "Self-drive journeys through Europe\u2019s lakes, mountain passes and old towns, with the route, the stays and the transport thoughtfully arranged.",
  },
  "kerala-resorts": {
    kind: "resort",
    title: "Somewhere to simply be.",
    description:
      "From the backwaters to the coast. Explore ideas for a slower Kerala stay.",
  },
  destinations: {
    kind: "destination",
    title: "A world worth wandering.",
    description:
      "Follow your curiosity. Find a place that feels like your next chapter.",
  },
};
const titles: Record<string, string> = {
  about: "A place in mind. A journey made yours.",
  contact: "Let’s talk about your next trip.",
  faqs: "A little clarity before you go.",
  privacy: "Privacy policy",
  terms: "Terms and conditions",
  cancellation: "Cancellation information",
};
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (PAGE_SEO[section])
    return pageMeta({ ...PAGE_SEO[section], path: `/${section}` });
  return {
    title: catalogues[section]?.title || titles[section] || "Page not found",
    alternates: { canonical: `/${section}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const c = catalogues[section];
  if (section === "resorts-and-villas") permanentRedirect("/resorts-and-stays");
  if (c) {
    const items = (await publicContent()).filter((x) =>
      collectionOptions.some(([id]) => id === section)
        ? inCollection(x, section) ||
          (section === "south-india" &&
            x.kind === "destination" &&
            southIndiaLocations.some((place) => place.slug === x.slug))
        : x.kind === c.kind &&
          (section !== "south-asia" || x.region === "South Asia") &&
          (section !== "south-india" ||
            southIndiaLocations.some((place) => place.slug === x.slug)) &&
          (section !== "domestic-trips" || x.region === "India") &&
          (section !== "international-trips" || x.region !== "India") &&
          (section !== "kerala-resorts" || /kerala/i.test(x.location)) &&
          (section !== "visa-free-destinations" ||
            visaGuides.some((v) => v.country === x.country)),
    );
    return (
      <>
        <main id="main" className="container page-main">
          <div className="page-intro">
            <p className="eyebrow">Pick your place</p>
            <h1>{c.title}</h1>
            <p>{c.description}</p>
          </div>
          <CatalogueStatus />
          {section === "visa-free-destinations" && (
            <section className="visa-guidance">
              <h2>Before choosing your trip</h2>
              <p>
                For Indian ordinary passport holders travelling for tourism.
                Checked 9 November 2026. Visa exemptions and free visas have
                different requirements. They do not waive entry documents,
                permits or fees. Confirm the rules for your travel date before
                making arrangements.
              </p>
              <div className="visa-guide-grid">
                {visaGuides.map((v) => (
                  <article key={v.country}>
                    <h3>{v.country}</h3>
                    <p>{v.note}</p>
                    <a href={v.source} target="_blank" rel="noreferrer">
                      Official entry guidance ↗
                    </a>
                  </article>
                ))}
              </div>
            </section>
          )}
          <Suspense>
            <Catalogue
              items={items}
              stays={c.kind === "resort"}
              destinations={
                c.kind === "destination" && section !== "south-india"
              }
            />
          </Suspense>
        </main>
        <Footer />
      </>
    );
  }
  if (!titles[section]) notFound();
  const s = await settings();
  return (
    <>
      <main id="main" className="container page-main prose-page">
        <p className="eyebrow">PickTheMap</p>
        <h1>{titles[section]}</h1>
        {section === "about" ? (
          <>
            <p className="lead">
              We help turn a place on your wish list into a holiday that feels
              like you.
            </p>
            <p>
              {s.about ||
                "PickTheMap organises customised holidays and travel arrangements based on what matters to each traveller. Explore international holidays, Europe road trips, Indian escapes and Kerala stays, then share your ideas with us."}
            </p>
            <Link className="button" href="/plan-my-trip">
              Let’s plan your trip ↗
            </Link>
          </>
        ) : section === "contact" ? (
          <>
            <p className="lead">
              A destination, a question, or just the beginnings of an idea. We’d
              love to hear it.
            </p>
            <div className="contact-box">
              {s.email && (
                <p>
                  Email: <a href={`mailto:${s.email}`}>{s.email}</a>
                </p>
              )}
              {s.phone && (
                <p>
                  Phone: <a href={`tel:${s.phone}`}>{s.phone}</a>
                </p>
              )}
              {s.address && <p>{s.address}</p>}
              <Link className="button" href="/plan-my-trip">
                Send a trip enquiry ↗
              </Link>
              {s.whatsapp && (
                <a
                  className="button secondary"
                  href={`https://wa.me/${s.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp ↗
                </a>
              )}
            </div>
            <Link href="/faqs" className="text-link">
              Browse frequently asked questions →
            </Link>
          </>
        ) : section === "faqs" ? (
          <div className="faqs">
            {s.faqs.map((x, i) => (
              <details key={i}>
                <summary>
                  {x.question}
                  <span>+</span>
                </summary>
                <p>{x.answer}</p>
              </details>
            ))}
          </div>
        ) : (
          <>
            {/* Text written in admin wins; otherwise the built-in policy. */}
            <PolicyText
              text={
                s[section as PolicyKey] || legalDefaults[section as PolicyKey]
              }
            />
            {section === "terms" && <PhotoCredits />}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
