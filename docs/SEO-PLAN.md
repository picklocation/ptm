# SEO plan

Approved by the owner on 7 December 2026 (overall direction). Target customers are in India; no pages target other countries as customer markets. Keywords below are starting ideas to confirm in Search Console (no search-volume data was used). Only pages and packages that exist are covered; do not mass-edit auto-generated sample pages.

## Status

| Phase | Scope | State |
| --- | --- | --- |
| 1 | Unblock indexing: robots.txt, sitemap, per-page noindex, homepage canonical, admin exclusion, this plan | Built on branch `claude/seo-phase-1`; not merged |
| 2 | Titles, descriptions, `lang="en-IN"`, social-share tags and default image for core and collection pages | Not started |
| 3 | Redirects, structured data, internal links | Not started |
| 1b | Per-record "Hide from search" setting (owner decision 8 Dec 2026) | Built on branch `claude/hide-from-search`; not merged |
| 4 | Content for About, Contact, FAQs and priority destinations; Search Console | Not started |

## Findings that led to the plan (audit of 7 December 2026)

1. While the "samples showing" switch was on, `robots.txt` was `Disallow: /`, the sitemap was empty and every page carried `noindex, nofollow`, including the four real packages.
2. Titles use the poetic headline ("Find your next great story."); nearly every page repeats one site-wide description; the homepage had no canonical tag; there are no social-share tags or structured data.
3. `/kerala-resorts` duplicates `/resorts-and-stays`; `/south-asia` has no navigation link; five Thailand slugs contain `demo-`; `<html lang>` is `en`; the hidden cookie dialog adds a "Cookie settings" heading to every page.

## Phase 1 rules (implemented in `src/lib/seo.ts`)

- `robots.txt`: in production, `Allow: /` and disallow `/admin`, `/adminportal`, `/api`, `/preview`; everywhere else `Disallow: /`. The samples switch is no longer an input.
- Sitemap: the fixed pages (home, about, contact, faqs, plan-my-trip, holidays, international-trips, domestic-trips, europe-road-trips, south-india, visa-free-destinations, destinations) plus every published, non-sample record at its detail URL. Sample records are never listed. `/south-asia` and `/kerala-resorts` are left out. The Resorts & Stays pages are listed only for destinations that have a verified property.
- Sample detail pages keep their own `noindex, nofollow`. Resorts & Stays pages with no verified property are `noindex, follow`.
- Site-wide `noindex` now applies only outside production or while the catalogue is unavailable. All `/adminportal` pages are `noindex`.
- The homepage has a canonical tag.

Current limit: all 13 destination records are samples, so no destination page is listed or indexable until the owner adopts them (clears the sample flag through the planned admin step). The four real packages are DISCOVER Europe, Euro Drive, Georgia 4D/3N and Kashmir Snow Trail 5 days.

## Proposed titles, descriptions and headings (Phase 2)

Titles under 60 characters, descriptions under 155. Canonical is always the page's own full `https://www.pickthemap.in/...` URL.

| Page | URL | Target keyword | SEO title | Meta description | H1 |
| --- | --- | --- | --- | --- | --- |
| Home | `/` | custom holiday packages India | Custom Holiday Packages & Europe Road Trips \| PickTheMap | Personalised international and Indian holidays, Europe self-drive trips and Kerala stays, planned around you. Send an enquiry for a custom quote. | Keep "Pick the place. We'll plan the way." |
| About | `/about` | about PickTheMap | About PickTheMap \| Custom Holiday Planners | PickTheMap plans customised holidays, Europe self-drive trips and Indian escapes around what matters to you. Meet the team and see how we plan. | A place in mind. A journey made yours. |
| Contact | `/contact` | contact PickTheMap | Contact PickTheMap \| Plan Your Trip | Tell us your destination, dates and who is travelling. Send an enquiry or message us on WhatsApp and we will reply with a personal quote. | Contact PickTheMap |
| FAQs | `/faqs` | holiday planning FAQs | Holiday Planning FAQs \| PickTheMap | Answers on custom itineraries, enquiries, quotes and how PickTheMap plans your trip, before you decide. | Holiday planning questions, answered |
| Plan my trip | `/plan-my-trip` | custom trip quote | Request a Custom Trip Quote \| PickTheMap | Share where you want to go and when. PickTheMap replies with a personalised itinerary and quote. No booking is made until you confirm. | Keep current |
| International | `/international-trips` | international holiday packages from India | International Holiday Packages from India \| PickTheMap | Custom international holidays for Indian travellers: Southeast Asia, South Asia and Europe. Pick a place and we plan the details. | International holidays, planned for you |
| India | `/domestic-trips` | India holiday packages | India Holiday Packages \| Kashmir, Kerala & More \| PickTheMap | Custom India holidays across Kashmir, Kerala, Rajasthan, Goa and the Himalayas, planned around your dates and pace. | India holiday packages |
| Europe road trips | `/europe-road-trips` | Europe self drive packages | Europe Self-Drive Road Trip Packages \| PickTheMap | Scenic Europe self-drive packages with routes, stays and a rental car arranged. See DISCOVER Europe and Euro Drive. | Europe self-drive road trips |
| South India | `/south-india` | South India holiday packages | South India Holiday Packages \| PickTheMap | Plan South India trips: Munnar, Wayanad, Ooty, Kodaikanal and Vagamon, with stays and routes arranged for you. | South India holiday packages |
| Visa-free | `/visa-free-destinations` | visa free countries for Indians | Visa-Free Countries for Indian Travellers \| PickTheMap | Destinations Indian passport holders can visit without a prior visa, with entry conditions explained. Check rules before you travel. | Keep the label "Visa-Free-destinations"; add a "last checked" date |
| Resorts & Stays | `/resorts-and-stays` | Kerala resorts | Stay `noindex` until a verified resort exists | | |

Collection H1s are currently poetic ("A world worth wandering."). Owner decision pending: descriptive H1s, or keep the voice and put the keyword in the line beneath.

### Real packages

| Package | URL | Target keyword | Notes |
| --- | --- | --- | --- |
| DISCOVER Europe | `/europe-road-trips/discover-europe` | Europe self drive 7 days | Keep current title and description; price AED 5,999 per person. Audience (Indians in the UAE?) to be confirmed. |
| Euro Drive | `/europe-road-trips/euro-drive` | Europe road trip package from Kerala | Keep current title; price ₹193,000 per person. |
| Georgia 4D/3N | `/holidays/georgia-4d-3n` | Georgia holiday package from India | Keep current copy. |
| Kashmir Snow Trail | `/holidays/kashmir-snow-trail-5-days` | Kashmir snow trip 5 days | Keep current copy. |

### Destination pages

Existing clean URLs `/destinations/{place}` stay. Priority: Kerala, Munnar, Wayanad, Ooty, Kodaikanal, Vagamon, Thailand, Bali, Singapore, Switzerland, Italy: one real title and description each through the existing SEO fields in admin (pattern "{Place} Holiday Packages | PickTheMap"). Vattavada and Kolukkumalai stay `noindex`, folded into Munnar for now. Content needs the owner's facts; nothing is invented.

## Technical plan for later phases

- **URLs:** keep all. Rename only the five `demo-thailand-*` slugs, with 301 redirects, and only if those packages are adopted.
- **Redirects:** `/kerala-resorts` to `/resorts-and-stays` (301); keep the `/resorts-and-villas` redirect; confirm in Vercel that `pickthemap.in` redirects to `www`.
- **Structured data:** Organization (travel agency) with the owner's real phone, email and address; BreadcrumbList on collection and package pages; TouristTrip for the four real packages with a price only for the two Europe packages; FAQPage on the FAQs page (valid, unlikely to give a rich result).
- **Other tags:** social-share tags with a default image; `<html lang="en-IN">`; stop rendering the hidden cookie dialog's heading on every page.
- **Search Console:** domain property via DNS TXT record; submit `sitemap.xml`; inspect 8 to 10 key URLs; link to GA4 once analytics is verified.
- **Internal links:** home to every collection; collections to their packages; packages to their destination and to each other; footer links to Europe, South India and visa-free.

## Owner decisions still open

1. Which sample records to adopt (clear the sample flag), so destination and package pages become indexable.
2. Business details for Organization schema and the Contact page: phone, email, address, social links.
3. DISCOVER Europe's audience (AED price, flights from the UAE).
4. Collection H1 style.
