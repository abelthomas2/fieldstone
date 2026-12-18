# Fieldstone website

The website for Fieldstone Answering, built with Next.js (App Router) and React: the homepage, five trade pages (electricians, HVAC, plumbing, contractors, property management), About, Contact, Privacy and Terms.

The live site, https://tryfieldstone.com, is built by Netlify from this repository's `main` branch.

```
npm install
npm run dev            # http://localhost:3000
npm run build:static   # the whole site as plain files, in the `out` folder, for any web host
npm run build          # the usual Next.js build, for a host that runs Next.js
npm run lint
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/site.ts` | Settings: name, owner, contact details, links, price, what the service can do. Change these first. |
| `content/home.ts` | Every word on the homepage. |
| `content/electricians.ts`, `hvac.ts`, `plumbers.ts`, `contractors.ts`, `property-management.ts` | Every word on each trade page, one file a trade. |
| `content/trades.ts` | The list of trade pages. The Trades menu in the header, the footer, the sitemap and the links between trade pages are built from it. |
| `content/company.ts` | Every word on the About and Contact pages. |
| `content/legal.ts` | The privacy policy and the terms, as drafts. |
| `app/page.tsx` | Homepage layout. |
| `components/TradePage.tsx` | The layout every trade page shares. |
| `app/<trade>-answering-service/page.tsx` | One short file a trade page: it names the content file and hands it to the layout. |
| `app/about`, `app/contact`, `app/privacy`, `app/terms` | The four plain pages. |
| `app/tokens.css` | Colours, type and spacing. Same file as `brand/tokens/tokens.css`. |
| `app/globals.css` | All styling. |
| `components/` | The shared pieces: header, footer, ticket, bond grid, steps, pricing, questions. |
| `components/TradesMenu.tsx` | "Trades" in the header: a button that opens the list of trade pages. It shows wherever the menu bar does, which is on screens wider than a phone. |
| `components/TrialRequest.tsx` | The "Request My 7-Day Free Trial" form that every trial button opens. |
| `components/ProductShot.tsx` | The call log and text message pictured at the top of the homepage and each trade page. |
| `components/SectionLink.tsx` | Menu links to "How it works", "Pricing" and "Questions". They scroll on the pages that have those sections and go to the homepage from the rest. |
| `components/PageGround.tsx` | Keeps the colour a phone shows around the page right at both ends: white above the header, and the footer's colour below the footer. |
| `content/photos.ts` | The list of photos: each one's file name, description, focus point and credit. |
| `components/Photo.tsx` | Draws a photo from that list at whatever size the layout needs. |
| `public/photos/` | The photo files. See "Photos" below. |
| `public/owner/` | The owner photo on the About page, at two sizes. To change it, replace both files with pictures of the same shape (4 wide by 5 tall). |
| `app/fonts/` | Roboto Slab and Public Sans, served from the site, with their licences. |

## Settings read when the site is built

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_TRIAL_FORM_ENDPOINT` | The address of the Formspree form that receives trial requests. Left unset, it is the form set in `content/site.ts`. |
| `NEXT_PUBLIC_SIGNUP_URL` | The service's sign-up page. Once set, trial buttons go there and the request form is switched off. |
| `NEXT_PUBLIC_SITE_URL` | The live address of the site. Left unset, it is `https://tryfieldstone.com`, set in `content/site.ts`. |

## Photos

There are six: one for each trade, and a roofer on the homepage. A trade's photo is used twice, on its block in the homepage's list of trades and beside "What is…" on its own page.

| File | Shows | Photographer | Source |
| --- | --- | --- | --- |
| `electrician-fitting-wall-plate` | Hands fitting a wall plate | Michael Kahn | https://unsplash.com/photos/a-man-fixing-a-light-switch-on-a-wall-39Npb2siceI |
| `hvac-technician-outdoor-unit` | Hands connecting a hose to an outdoor AC unit | Joel Muniz | https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-8RbiLgfqoqQ |
| `plumber-under-sink` | Hands on the drain fitting under a sink | Timur Shakerzianov | https://unsplash.com/photos/a-man-fixing-a-water-heater-in-a-room-kxuz4YrLxSc |
| `contractor-measuring-lumber` | A hand and a tape measure on a length of lumber | infinity lifespaces | https://unsplash.com/photos/a-man-using-a-circular-saw-to-cut-a-piece-of-wood-6gzVcSYWY4I |
| `apartment-building-at-dusk` | An apartment building with a few windows lit | Alexandre Lallemand | https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-3I8Jv3-TNro |
| `roofer-fastening-metal-roof` | Hands tightening a fastener on a metal roof | Sergio Martins | https://unsplash.com/photos/hands-using-a-tool-to-fasten-metal-roofing-E07VvBCSSNE |

All six were downloaded from Unsplash on 18 December 2026, each marked "Free to use under the Unsplash License". That licence allows commercial use and asks for no credit; the one thing it rules out is collecting Unsplash photos to build a competing photo service. The licence covers the photo, not the people or products in it, so each was chosen and cropped to show no recognisable face and no company name. The photos illustrate the work. Nothing on the site says they show customers, and nothing should.

What was changed: each was cropped to 3 wide by 2 high, colours were evened out so the six sit together, the dusk sky had its camera noise smoothed, and the maker's name on a watch dial in the plumbing photo was blurred.

Each photo is saved in `public/photos` at four widths (480, 800, 1200 and 1600 pixels), as WebP with a JPEG copy: `name-800.webp`, `name-800.jpg` and so on. The browser picks the smallest one that will be sharp. Nothing is loaded from another site.

To add or replace a photo: save it 3 wide by 2 high at those four widths in both formats, then add it to `content/photos.ts` with a description of what it shows, its focus (the point that must stay in view when a layout crops it, as two percentages from the left and from the top), and its credit. Add a row to the table above. The photos as downloaded, and the script that made these files from them, are in the `photos` folder one level up, which is not part of the GitHub repository.

To add a trade page: copy a trade's content file and rewrite it, give it a photo, add it to `content/trades.ts` and to `pagesWithSections` in `content/site.ts`, and copy one of the `app/<trade>-answering-service` folders, changing the content file it names.

The pre-launch checklist is in the README one folder up, in the project folder. That file is not part of the GitHub repository.
