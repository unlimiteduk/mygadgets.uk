# My Gadgets Whitton

React, TypeScript and Vite website for the repair shop at **23 High Street, Whitton, Twickenham TW2 7LB**. The canonical production origin is `https://www.mygadgetswhitton.co.uk`.

## Develop and verify

Use Node.js supported by Vite 7 (20.19+ or 22.12+) and install the existing lockfile with `npm ci`.

```sh
npm run dev
npm run build
npm test
npm run check:site
npm run preview
```

The build renders 142 routes into HTML before deployment, including lazy-loaded page content. Search engines and visitors receive the page heading, copy, links, canonical URL, metadata and JSON-LD without waiting for client rendering. There is a separate noindex 404 page. The sitemap contains 141 indexable URLs; repair status is a noindex customer utility.

`check:site` validates every generated HTML page, internal link and local asset, fragment targets, unique titles and descriptions, H1s, canonical URLs, social metadata, JSON-LD and sitemap exclusions. Unit tests cover range-price parsing and quote-only repair estimates.

## Business information and content

- `src/data/site.ts`: business identity, public phone numbers, Google profile/review links and opening hours. Verified against the connected Google Business Profile on 27 November 2026.
- `src/data/reviews.ts`: selected Google review quotes, plus the last-known summary (5.0 from 108 reviews, checked 27 November 2026). The quotes are not a live feed. The summary is replaced when the Places API responds; see below.
- `src/data/services.ts`, `extra-repairs.ts`, `console-faults.ts`, `models.ts`: repair information. Prices are provided in store after inspection and are not published in pages, booking summaries or structured data. Confirm parts, warranty terms and turnaround claims before publication.
- `src/data/listings.ts`: legacy stock data. Live MacBook cards on the homepage and shop pages come from `/api/macbooks`, which reads `https://mygadgets.uk/products.json`.
- `src/data/areas.ts`: information for customers visiting one Whitton shop. Do not invent branches, customer jobs, travel times, rankings or testimonials.

## Google rating

Place Details (Places API New) supplies `rating` and `userRatingCount`. Set both variables on the Vercel project for Production, and for Preview if a preview should show a live count:

- `GOOGLE_PLACES_API_KEY` — key allowed to call the Places API (New).
- `GOOGLE_PLACE_ID` — the shop's Google place id.

The production build writes that response into every page. `/api/google-rating` caches a successful response for 24 hours, and the daily cron in `vercel.json` requests it so the cache stays warm. After the page hydrates, the same route can replace the baked number. If either variable is missing, the request fails, or the payload is not a rating from 1 to 5 with an integer count, the site keeps 5.0 and 108 from 27 November 2026. It does not estimate a figure. Those pages and the fallback share one snapshot. The LocalBusiness JSON-LD does not include `aggregateRating`.

## Live MacBook stock

`/api/macbooks` fetches `https://mygadgets.uk/products.json?limit=250` on the server, normalises title, handle, GBP price, Shopify image URL, availability, variant id, product type and tags, keeps only machines with `available === true`, and caches a good response for 10 minutes. If Shopify or Cloudflare returns a challenge page, the route serves the last good payload or a fallback with a link to `https://mygadgets.uk/collections/all-macbooks`. Shop pages and the homepage hydrate those in-stock cards in the browser. A category with no in-stock machines shows an empty state with links to `/shop/`, the online collection and the Whitton shop. The prerendered HTML keeps the collection link so visitors without JavaScript can still reach live stock. Checkout stays on mygadgets.uk (`/cart/<variantId>:1` or the product page). Local customers can still visit or collect from 23 High Street, Whitton.

## Customer enquiries

Repair requests are prepared locally and sent by the visitor through WhatsApp. Contact forms prepare WhatsApp/email messages. There is no booking backend or live job database. The status page directs customers to the shop instead of returning fabricated records. Pickup is a request subject to confirmation.

No analytics provider is installed. The inactive analytics-consent banner is not displayed. Add any future measurement and consent behavior deliberately, with accurate visitor-facing information. Do not claim conversions are being measured before instrumentation is present.

## SEO and deployment

Page components use `Seo` for route-specific metadata. The server renderer waits for lazy routes before writing complete static HTML. Canonicals use the production origin, and `vercel.json` retains the existing domain redirects. Vercel deploys the repository; the existing PR preview is protected by Vercel authentication. Publishing the rebuild to `main` requires the owner's explicit approval.

Google Search Console verification is preserved in `index.html`. After publication, inspect the live pages and submit `/sitemap.xml` in the verified property, then monitor real search queries and leads. Search Console data is not connected in this chat yet. No ranking or indexing outcome is guaranteed.
