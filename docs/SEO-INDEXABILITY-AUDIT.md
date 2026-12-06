# SEO indexability audit: the 37 non-sample records in the sitemap

Audit date: 7 December 2026. Method: every one of the 37 live URLs was fetched from `https://www.pickthemap.in` and read; text was compared page against page after removing sentences that repeat across pages (call-to-action blocks, "Made for you" boilerplate). "Overlap" is the share of five-word phrases two pages have in common, so 65% means most of the wording is the same. Nothing was changed and no record was marked as a sample.

## Summary

| Recommendation | Pages |
| --- | --- |
| KEEP INDEXED | 16 |
| NEEDS REVIEW | 12 |
| NOINDEX | 9 |
| Total | 37 |

- **Strong pages (16):** Euro Drive, Kashmir, Georgia 4D, Azerbaijan 4D and 5D, Malaysia, Sri Lanka, the Wayanad stay listing and eight individual stays. Each has its own itinerary or property details, a price and clear inclusions.
- **Same-destination durations are the main risk.** Georgia (4D, 5D, 6D) and Azerbaijan (4D to 8D) have genuinely different itineraries and prices, but their intros and highlights overlap by 54–76%, and several pages chase the same search ("Azerbaijan 7 days" versus "Azerbaijan 8 days"). Different durations are real search intents, so I would not hide them all. I would keep the shortest or main page per country and the clearly different ones, and decide on the closest copies (Georgia 5D and 6D; Azerbaijan 6D, 7D and 8D) after the owner rewrites their intros.
- **Template pages are thin (9 noindex).** Four destination pages (Coorg, Kakkadampoyil, Alleppey, Thekkady) and five single-stay listing pages (Munnar, Vagamon, Ooty, Kodaikanal, Vattavada) are two-line templates that overlap 54–73% with each other and add nothing beyond the stay page they link to.
- **Individual stays:** eight are detailed and unique. Four (Dome Stay Wayanad, Valley View Ooty, Kodaikanal 1, Large Homestay Vattavada) still contain placeholders such as "Amenities and property information will be confirmed by the team" and "confirm"; Dome Stay Wayanad also lists rooms from another property.
- **DISCOVER Europe price conflict:** the meta description says AED 5,999, the page shows an offer price of ₹1,33,000.

## What I could and could not verify

- **Checked:** the text, price and itinerary consistency on each page, duplication between pages, placeholder wording, and that every package title, duration and price chip agree with each other.
- **Not checkable from the website:** whether prices, inclusions, supplier terms and photograph rights are true. Packages have no "verified" flag; stays do (`propertyVerified`, which is required for a stay to appear publicly), and I treat it as the owner's check. The owner should confirm the Georgia, Azerbaijan, Malaysia, Sri Lanka and Kashmir prices and inclusions are quotable.

## Full audit

Unique words are the words left after removing repeated boilerplate; they show how much real content is on the page.

| # | Page and URL | Type | Genuinely complete | Unique content | Details verified | Unique words | Recommendation | Reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Euro Drive<br>`/europe-road-trips/euro-drive` | Package (Europe self-drive) | Yes | Unique, long | Owner-supplied facts; price ₹193,000 matches | 2842 | **KEEP INDEXED** | Complete 11-day itinerary, map, inclusions, FAQs; the strongest page on the site. |
| 2 | DISCOVER Europe<br>`/europe-road-trips/discover-europe` | Package (Europe self-drive) | Yes | Unique, long | Mostly; price conflict | 1750 | **NEEDS REVIEW** | Content is excellent, but the description says AED 5,999 while the page shows an offer price of ₹1,33,000. Fix the price before relying on it in search. |
| 3 | Kashmir Snow Trail, 5 days<br>`/holidays/kashmir-snow-trail-5-days` | Package | Yes | Unique | Not checkable by me | 429 | **KEEP INDEXED** | Specific day-by-day plan, inclusions and extras with costs. Only one photo. |
| 4 | Georgia 4D/3N<br>`/holidays/georgia-4d-3n` | Package (Georgia, 4 days) | Yes | Unique itinerary; shares intro with 5D/6D (65–68%) | Not checkable by me | 362 | **KEEP INDEXED** | First and shortest Georgia option; own itinerary and price. Keep as the main Georgia page. |
| 5 | Georgia 5D/4N<br>`/holidays/georgia-5d-4n` | Package (Georgia, 5 days) | Yes | Overlaps 4D 68% and 6D 76% | Not checkable by me | 389 | **NEEDS REVIEW** | Same highlights as 4D with one extra free day; near-duplicate intro. Keep only if the intro and the extra day are made clearly different. |
| 6 | Georgia 6D/5N<br>`/holidays/georgia-6d-5n` | Package (Georgia, 6 days) | Yes | Overlaps 5D 76%, 4D 65% | Not checkable by me | 414 | **NEEDS REVIEW** | Longest Georgia variant, closest to 5D. Competes with it for the same searches. |
| 7 | Azerbaijan 4D/3N<br>`/holidays/azerbaijan-4d-3n` | Package (Azerbaijan, 4 days) | Yes | Unique; 26–44% overlap with others | Not checkable by me | 369 | **KEEP INDEXED** | Distinct itinerary and price; lowest overlap in the Azerbaijan set. |
| 8 | Azerbaijan 5D/4N<br>`/holidays/azerbaijan-5d-4n` | Package (Azerbaijan, 5 days) | Yes | Unique; 30–44% overlap | Not checkable by me | 361 | **KEEP INDEXED** | Own itinerary, price and highlights; overlap acceptable. |
| 9 | Azerbaijan 6D/5N<br>`/holidays/azerbaijan-6d-5n` | Package (Azerbaijan, 6 days) | Yes | Overlaps 7D 59%, 8D 54% | Not checkable by me | 377 | **NEEDS REVIEW** | Itinerary is distinct but the wording reuses the 7D and 8D pages. |
| 10 | Azerbaijan 7D/6N<br>`/holidays/azerbaijan-7d-6n` | Package (Azerbaijan, 7 days) | Yes | Overlaps 8D 65%, 6D 59% | Not checkable by me | 400 | **NEEDS REVIEW** | Close to the 6D and 8D pages; several pages chase the same search. |
| 11 | Azerbaijan 8D/7N<br>`/holidays/azerbaijan-8d-7n` | Package (Azerbaijan, 8 days) | Yes | Overlaps 7D 65%, 6D 54% | Not checkable by me | 427 | **NEEDS REVIEW** | Adds Sheki, but most wording duplicates the 7D page. |
| 12 | Malaysia 4D/3N (Kuala Lumpur & Genting)<br>`/holidays/malaysia-4d-3n` | Package | Yes | Unique | Not checkable by me | 337 | **KEEP INDEXED** | Only Malaysia package; complete itinerary, inclusions and price. |
| 13 | Sri Lanka 5D/4N<br>`/holidays/sri-lanka-5d-4n` | Package | Yes | Unique | Not checkable by me | 400 | **KEEP INDEXED** | Only Sri Lanka package; complete and specific. |
| 14 | Goa<br>`/destinations/goa` | Destination | Partly | Mostly cards of sample packages | No | 239 | **NEEDS REVIEW** | Real text is two lines; the rest is five sample Goa packages with formula prices. Index only once real Goa content or packages exist. |
| 15 | Thekkady<br>`/destinations/thekkady` | Destination | No | Template text plus one sample card | No | 139 | **NOINDEX** | One-line stay template; no real destination content. |
| 16 | Alleppey<br>`/destinations/alleppey` | Destination | No | Template text plus one sample card | No | 95 | **NOINDEX** | Same template as Coorg; shows a sample Kerala package. |
| 17 | Coorg<br>`/destinations/coorg` | Destination | No | Template; 67% identical to 3 others | No | 52 | **NOINDEX** | Two-line template ("Resorts and stays in Coorg"), no packages, no stays. |
| 18 | Kakkadampoyil<br>`/destinations/kakkadampoyil` | Destination | No | Template; 67% identical to 3 others | No | 52 | **NOINDEX** | Same as Coorg: a template with nothing real on it. |
| 19 | Resorts & Stays (hub)<br>`/resorts-and-stays` | Stay hub | Partly | Unique, short | Yes (links only) | 96 | **NEEDS REVIEW** | Lists 16 destination cards but only 6 have stays; the other 10 lead to empty (noindex) pages. Decide whether to show only destinations with stays. |
| 20 | Stays in Wayanad<br>`/resorts-and-stays/wayanad` | Stay destination listing | Yes | Unique list of 7 stays | Stays are admin-verified | 182 | **KEEP INDEXED** | Real list of 7 verified properties with prices. Uses the generic site description (Phase 2). |
| 21 | Stays in Munnar<br>`/resorts-and-stays/munnar` | Stay destination listing | Thin | Templated; 59–73% overlap with siblings | Yes (1 stay) | 62 | **NOINDEX** | One stay and a template intro; the stay page itself is the useful one. |
| 22 | Stays in Vagamon<br>`/resorts-and-stays/vagamon` | Stay destination listing | Thin | Templated; 54–64% overlap | Yes (1 stay) | 76 | **NOINDEX** | One stay and a template intro. |
| 23 | Stays in Ooty<br>`/resorts-and-stays/ooty` | Stay destination listing | Thin | Templated; 64–65% overlap | Yes (1 stay) | 54 | **NOINDEX** | One stay and a template intro (about 50 unique words). |
| 24 | Stays in Kodaikanal<br>`/resorts-and-stays/kodaikanal` | Stay destination listing | Thin | Templated; 73% overlap | Yes (1 stay) | 49 | **NOINDEX** | One stay and a template intro. |
| 25 | Stays in Vattavada<br>`/resorts-and-stays/vattavada` | Stay destination listing | Thin | Templated; 65–73% overlap | Yes (1 stay) | 51 | **NOINDEX** | One stay and a template intro. |
| 26 | PickTheMap A-Frame Cabins Vagamon 01<br>`/resorts-and-villas/pickthemap-a-frame-cabins-vagamon-01` | Individual stay | Yes | Unique, detailed | Admin-verified | 328 | **KEEP INDEXED** | Rich detail: cabin layout, occupancy, amenities, ₹8,000 rate. Title needs a real name later. |
| 27 | PickTheMap A-Frame Pool Villa Wayanad 03<br>`/resorts-and-villas/pickthemap-a-frame-pool-villa-wayanad-03` | Individual stay | Yes | Unique | Admin-verified | 174 | **KEEP INDEXED** | Specific villa description, amenities, from ₹1,800. |
| 28 | PickTheMap Family Resort Munnar 01<br>`/resorts-and-villas/pickthemap-family-resort-munnar-01` | Individual stay | Yes | Unique, detailed | Admin-verified | 233 | **KEEP INDEXED** | Named room types with sizes and bed types; from ₹4,800. |
| 29 | PickTheMap Family Resort Wayanad 04<br>`/resorts-and-villas/pickthemap-family-resort-wayanad-04` | Individual stay | Yes | Unique | Admin-verified | 179 | **KEEP INDEXED** | Distinct room types, facilities, from ₹2,250. |
| 30 | PickTheMap Glamping Domes Wayanad 05<br>`/resorts-and-villas/pickthemap-glamping-domes-wayanad-05` | Individual stay | Yes | Unique | Admin-verified | 221 | **KEEP INDEXED** | Clear dome description, inclusions (jeep safari, walk), from ₹2,400. |
| 31 | PickTheMap Group Villa Wayanad 06<br>`/resorts-and-villas/pickthemap-group-villa-wayanad-06` | Individual stay | Yes | Unique | Admin-verified | 220 | **KEEP INDEXED** | Specific location (Banasura Sagar), room types and meal terms, from ₹960. |
| 32 | PickTheMap Pool Cottages Wayanad 02<br>`/resorts-and-villas/pickthemap-pool-cottages-wayanad-02` | Individual stay | Yes | Unique, detailed | Admin-verified | 303 | **KEEP INDEXED** | Cottage types, suite sizes, add-ons, from ₹4,800. |
| 33 | PickTheMap Tree House Resort Wayanad 07<br>`/resorts-and-villas/pickthemap-tree-house-resort-wayanad-07` | Individual stay | Yes | Unique | Admin-verified | 230 | **KEEP INDEXED** | Tree-house room types, meals, check-in times, from ₹5,400. |
| 34 | PickTheMap Dome Stay Wayanad<br>`/resorts-and-villas/pickthemap-dome-stay-wayanad-01` | Individual stay | No | Short; mixed-up rooms | Flag set, but content says "confirm" | 177 | **NEEDS REVIEW** | Lists "Tree Trunk" and "Tree House" rooms from another property (07), plus "Wi-Fi – confirm", "Parking – confirm" and "Amenities … confirmed by the team". |
| 35 | PickTheMap Valley View Resort Ooty 1<br>`/resorts-and-villas/pickthemap-dome-stay-ooty-01` | Individual stay | Partly | Unique, but source names leak in | Flag set; amenities pending | 219 | **NEEDS REVIEW** | Slug says dome stay, title says resort; text contains stray source names ("flytap", "holidify") and "Amenities … confirmed by the team". |
| 36 | PickTheMap Kodaikanal 1<br>`/resorts-and-villas/pickthemap-kodaikanal-01` | Individual stay | Partly | Unique | Flag set; amenities pending | 159 | **NEEDS REVIEW** | Good description, but "Amenities and property information will be confirmed by the team." |
| 37 | PickTheMap Large Homestay Vattavada 01<br>`/resorts-and-villas/pickthemap-large-homestay-vattavada-01` | Individual stay | Partly | Unique | Flag set; amenities pending | 201 | **NEEDS REVIEW** | Bed counts are clear, but amenities are "to be confirmed" and no meal plan is given. |

## Same-destination durations

| Destination | Pages | Overlap | Suggested handling |
| --- | --- | --- | --- |
| Georgia | 4D/3N, 5D/4N, 6D/5N | 4D–5D 68%, 4D–6D 65%, 5D–6D 76% | Keep 4D. Rewrite the 5D and 6D intros so each says what the extra days add, then keep them; otherwise noindex the closest copy. |
| Azerbaijan | 4D, 5D, 6D, 7D, 8D | 4D–5D 44%, 6D–7D 59%, 7D–8D 65% | Keep 4D and 5D. Treat 6D, 7D and 8D together: rewrite so each has its own focus (for example, 8D = adds Sheki), or keep one of 6D and 7D. |
| Malaysia, Sri Lanka, Kashmir | One page each | none | Keep. |

An alternative is one "Georgia holidays" and one "Azerbaijan holidays" page that explain the durations and link to each. That needs new content and is a Phase 2 or 3 decision.

## Individual resort and stay pages

- Eight stays are good: specific room types, sizes, rates and policies. Their titles are placeholders ("PickTheMap Family Resort Wayanad 04"); real property names would help search.
- Four stays need the owner's attention before they are indexed: Dome Stay Wayanad (mixed-up room list), Valley View Ooty (slug and title disagree, stray source names in the text), Kodaikanal 1 and Large Homestay Vattavada (amenities pending).
- Common to all stays: a leftover "Picture yourself here" heading, and a "2 days · 1 nights" chip that reads oddly.

## Other findings

1. **Per-page noindex needs a new mechanism.** Today only a record's sample flag triggers `noindex`, and you asked me not to mark pages as samples. For NOINDEX and NEEDS REVIEW pages, the plan is a separate "hide from search" setting on each record, plus a rule for stay listing pages with fewer than two stays. Building it is a code change and would be proposed as its own step.
2. **Sample content on real pages:** the Goa, Thekkady and Alleppey destination pages show sample packages with formula-generated prices to visitors, while the sample pages they link to are noindex.
3. **Generic descriptions:** the stay listing pages use the site-wide description; destination pages use one line ("Resorts and stays in Coorg."). Phase 2 covers titles and descriptions.
4. **Images:** Azerbaijan pages share two photographs (Baku Maiden Tower and Gabala) across five pages, and Georgia pages share two (Gudauri and Sighnaghi). Acceptable, but they make the pages look similar.

## Open questions for the owner

1. Georgia 5D and 6D, Azerbaijan 6D, 7D and 8D: rewrite so each is distinct, or keep fewer pages?
2. DISCOVER Europe: is the offer price ₹1,33,000 or AED 5,999?
3. Are the Georgia, Azerbaijan, Malaysia, Sri Lanka and Kashmir prices and inclusions real, quotable offers?
4. The four stay pages with placeholders: complete them or hold them back from search?
5. The nine template pages: is `noindex` acceptable until they have real content?
