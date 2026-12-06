# Proposed "Hide from search" settings (for owner approval)

Nothing below has been applied. No live record has been changed. Each setting is made by the owner in Admin → Content & media → open the record → "Search appearance" → tick **Hide from search**, then **Publish** (Save draft does not change the live page). Untick and publish again to reverse it.

What the setting does: the page gets `noindex, follow`, is left out of `sitemap.xml`, and stays reachable for visitors. It is separate from the sample flag; a sample that is also hidden keeps the stricter sample `noindex, nofollow`.

## Based on the owner's decisions of 7 December 2026

| # | Page (live URL) | Record to open | Reason |
| --- | --- | --- | --- |
| 1 | `/holidays/georgia-5d-4n` | Georgia 5D/4N | Held for rewriting (76% overlap with 6D) |
| 2 | `/holidays/georgia-6d-5n` | Georgia 6D/5N | Held for rewriting |
| 3 | `/holidays/azerbaijan-6d-5n` | Azerbaijan 6D/5N | Held for rewriting |
| 4 | `/holidays/azerbaijan-7d-6n` | Azerbaijan 7D/6N | Held for rewriting |
| 5 | `/holidays/azerbaijan-8d-7n` | Azerbaijan 8D/7N | Held for rewriting |
| 6 | `/resorts-and-villas/pickthemap-dome-stay-wayanad-01` | PickTheMap Dome Stay Wayanad | Incomplete: mixed-up rooms, "confirm" placeholders |
| 7 | `/resorts-and-villas/pickthemap-dome-stay-ooty-01` | PickTheMap Valley View Resort Ooty 1 | Incomplete: amenities pending, stray source names |
| 8 | `/resorts-and-villas/pickthemap-kodaikanal-01` | PickTheMap Kodaikanal 1 | Incomplete: amenities pending |
| 9 | `/resorts-and-villas/pickthemap-large-homestay-vattavada-01` | PickTheMap Large Homestay Vattavada 01 | Incomplete: amenities pending |
| 10 | `/destinations/coorg` | Coorg (destination) | Thin template |
| 11 | `/destinations/kakkadampoyil` | Kakkadampoyil (destination) | Thin template |
| 12 | `/destinations/alleppey` | Alleppey (destination) | Thin template |
| 13 | `/destinations/thekkady` | Thekkady (destination) | Thin template |
| 14 | `/resorts-and-stays/munnar` | Munnar (destination record) | Thin single-stay listing |
| 15 | `/resorts-and-stays/vagamon` | Vagamon (destination record) | Thin single-stay listing |
| 16 | `/resorts-and-stays/ooty` | Ooty (destination record) | Thin single-stay listing |
| 17 | `/resorts-and-stays/kodaikanal` | Kodaikanal (destination record) | Thin single-stay listing |
| 18 | `/resorts-and-stays/vattavada` | Vattavada (destination record) | Thin single-stay listing |

Rows 14 to 18: a stay listing page follows the **destination record with the same name**. Ticking the box on, for example, the Munnar destination record also hides `/destinations/munnar`, which is already `noindex` because it is a sample. The setting still works if samples are later switched off.

## Not proposed (waiting on the owner)

- **DISCOVER Europe** stays indexed as now, pending the confirmed price. Say if you would rather hide it until then.
- **Goa** destination and the **Resorts & Stays hub** were NEEDS REVIEW and no decision was given; left unchanged.
- Georgia 4D and Azerbaijan 4D/5D stay indexed, as decided.
- No package price or inclusion is treated as verified.

## Result once all 18 are applied

The sitemap drops from 49 to 31 URLs (the 12 main pages plus 19 records and listings). Stay listing pages already `noindex` because they have no verified stay are unaffected.
