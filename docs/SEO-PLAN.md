# SEO plan

Approved by the owner on 7 December 2026 (overall direction). Target customers are in India; no pages target other countries as customer markets. Keywords below are starting ideas to confirm in Search Console (no search-volume data was used). Only pages and packages that exist are covered; do not mass-edit auto-generated sample pages.

## Status

| Phase | Scope | State |
| --- | --- | --- |
| 1 | Unblock indexing: robots.txt, sitemap, per-page noindex, homepage canonical, admin exclusion, this plan | Built on branch `claude/seo-phase-1`; not merged |
| 2 | Titles, descriptions, subheadings, `lang="en-IN"`, social-share tags and default image for core and collection pages | Built on branch `claude/seo-phase-2` with the owner's adjustments; not merged |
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

## Phase 2 proposal: titles, descriptions, subheadings (draft for owner review, 8 December 2026)

Owner decisions: keep the existing H1 headlines exactly as they are; add a descriptive subheading under each collection H1; premium and adventurous in tone, not generic or keyword-heavy; Indian travellers addressed naturally. Titles are under 62 characters and descriptions under 155. Canonical is always the page's own full `https://www.pickthemap.in/...` URL. No prices, itineraries, package text or URLs change.

### The 10 core and collection pages

| Page | URL | SEO title | Meta description | H1 (unchanged) |
| --- | --- | --- | --- | --- |
| Home | `/` | PickTheMap \| Custom Holidays & Europe Road Trips from India | Pick the place, we'll plan the way. Personalised international and India holidays, Europe self-drive trips and Kerala stays, with a quote made for you. | Pick the place. We'll plan the way. |
| About | `/about` | About PickTheMap \| Holidays Planned Around You | PickTheMap plans custom holidays for Indian travellers: international escapes, Europe road trips and Kerala stays shaped around what matters to you. | A place in mind. A journey made yours. |
| Contact | `/contact` | Contact PickTheMap \| Tell Us Your Next Trip | Share a destination, your dates or just an idea. Send a trip enquiry or message PickTheMap on WhatsApp and we'll reply with a personal quote. | Let's talk about your next trip. |
| FAQs | `/faqs` | Travel Questions Answered \| PickTheMap FAQs | Answers on custom itineraries, enquiries, quotes and how PickTheMap plans your holiday, before you commit to anything. | A little clarity before you go. |
| Plan my trip | `/plan-my-trip` | Plan Your Trip \| Request a Personalised Quote \| PickTheMap | Tell us where you'd like to go and when. PickTheMap replies with a personalised itinerary and quote. Sending an enquiry does not confirm a booking. | Big dreams. Little details. Let's talk travel. |
| International | `/international-trips` | International Holiday Packages from India \| PickTheMap | Custom international holidays for Indian travellers, from Georgia and Azerbaijan to Southeast Asia and Europe. Choose a place and we plan the way. | International trips |
| India | `/domestic-trips` | India Holiday Packages \| Kashmir, Kerala & More \| PickTheMap | Custom India holidays, from Kashmir's snow trails to Kerala's backwaters and Rajasthan's palaces, planned around your dates, pace and group. | Discover more of India |
| Europe road trips | `/europe-road-trips` | Europe Self-Drive Road Trip Packages \| PickTheMap | Scenic Europe self-drive journeys with routes, stays and transport arranged. See DISCOVER Europe (7 days) and Euro Drive (11 days). | Take the scenic route. |
| South India | `/south-india` | South India Holiday Packages \| PickTheMap | Misty hill stations, tea estates and backwaters: plan Munnar, Wayanad, Ooty, Kodaikanal and Vagamon at an unhurried pace, with stays arranged for you. | South India |
| Visa-free | `/visa-free-destinations` | Visa-Free Countries for Indian Passport Holders \| PickTheMap | Destinations Indian passport holders can visit without a prior visa or on a free visa, with entry conditions explained and a last-checked date. | Visa-Free-destinations |

Notes: the Europe title deliberately avoids "from India" until the audience for DISCOVER Europe (priced in AED, flights from the UAE) is confirmed. The visa page keeps the exact label "Visa-Free-destinations".

### Collection subheadings

Each replaces the current one-line paragraph under the H1 (same place on the page, same styling). The homepage hero paragraph is unchanged and stays hidden at 901px and wider; About, Contact, FAQs and Plan my trip keep their current body text (Phase 4).

| Page | H1 (unchanged) | Current paragraph | Proposed subheading |
| --- | --- | --- | --- |
| International | International trips | South Asia, Southeast Asia and Europe. Explore a holiday shaped around your favourite places. | Holidays beyond India, shaped around how you like to travel: Georgia and Azerbaijan, Southeast Asia, South Asia and Europe, with the pace and the stays planned for you. |
| India | Discover more of India | Kashmir valleys, Rajasthan palaces, Kerala backwaters and everything in between. | Snow-lined valleys in Kashmir, palaces in Rajasthan, backwaters in Kerala and the hills in between, each journey planned around your dates and your pace. |
| Europe road trips | Take the scenic route. | Explore Europe one beautiful stop at a time. Routes, stays and transport, thoughtfully arranged. | Self-drive journeys through Europe's lakes, mountain passes and old towns, with the route, the stays and the transport thoughtfully arranged. |
| South India | South India | From Wayanad and Munnar to the coast: choose a place and make the journey your own. | Misty hill stations, tea estates, backwaters and the coast: Munnar, Wayanad, Ooty, Kodaikanal and Vagamon, planned at an unhurried pace. |
| Visa-free | Visa-Free-destinations | Travel inspiration for Indian passport holders, with entry conditions explained. | Where Indian passport holders can travel without a prior visa or on a free visa. Entry conditions are explained for each country, and rules change, so note the date we last checked. |

(`/holidays` and `/destinations` keep their current poetic H1s and text; they are not in the Phase 2 list.)

### Stay listing pages: unique descriptions

Titles keep the current pattern "{Place} Resorts & Stays | PickTheMap". Each description is written only from the properties already published; if the properties change, the description is updated by hand. The pages for Munnar, Vagamon, Ooty, Kodaikanal and Vattavada are proposed for "Hide from search" (see `SEO-HIDE-PROPOSAL.md`), so their descriptions matter only once they are indexable. Destinations with no verified stay keep a plain description and stay `noindex`.

| Page | Proposed meta description |
| --- | --- |
| `/resorts-and-stays/wayanad` | Resorts and stays in Wayanad: tree houses, glamping domes, pool villas and family resorts. Share your dates and PickTheMap confirms rates and availability. |
| `/resorts-and-stays/munnar` | A hut-style family resort with valley-view rooms and a pool near Munnar's tea country. Share your dates and PickTheMap confirms availability and your rate. |
| `/resorts-and-stays/vagamon` | A-frame cabins with an infinity pool above Vagamon's meadows and valleys. Share your dates and PickTheMap confirms availability and your rate. |
| `/resorts-and-stays/ooty` | A hillside resort above Ketti Valley, between Ooty and Coonoor, with mountain-view balconies. Tell us your dates and we confirm availability and your rate. |
| `/resorts-and-stays/kodaikanal` | A two-bedroom A-frame wood cabin with a private deck in the hills outside Kodaikanal, breakfast included. Tell us your dates for a personal quote. |
| `/resorts-and-stays/vattavada` | A large homestay near Vattavada with 10 bedrooms and 18 beds, for single rooms or the full cottage for groups. Tell us your dates for a quote. |

### Social sharing

- **Image:** `https://www.pickthemap.in/images/places/alleppey.webp`, an existing file in the site (`public/images/places/alleppey.webp`), a Kerala houseboat on a palm-lined backwater. It returns 200 on the live site, is 1600 x 900, and a houseboat sits low and central, so the usual wide crop keeps it. Alt text already on the site: "Houseboat on the palm-lined backwaters of Kerala". It is an Unsplash photograph, so no credit is required.
- **Caveat:** the file is about 313 KB. WhatsApp sometimes skips previews for images above about 300 KB, so after launch test a link in WhatsApp. If it does not preview, the same photograph would need a smaller copy, which is a small separate step.
- **Not chosen:** the homepage hero (Kluane, Yukon; not a destination on sale) and the Euro Drive card photo (Lake Reschen, CC BY-SA, needs a credit when reused).
- **Tags:** page title and description reused as the share title and description, site name PickTheMap, locale `en_IN`, large-image card. Pages that have their own photograph (packages) can use it later; this phase sets the default only.

### Site-wide fixes

- `<html lang="en-IN">`.
- Cookie dialog heading: the settings dialog is only added to the page while it is open, so its "Cookie settings" heading no longer appears in every page's HTML. The banner, the dialog behaviour and the footer "Cookie settings" link are unchanged.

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
