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
| `content/trades.ts` | The list of trade pages. The footer, the sitemap and the links between trade pages are built from it. |
| `content/company.ts` | Every word on the About and Contact pages. |
| `content/legal.ts` | The privacy policy and the terms, as drafts. |
| `app/page.tsx` | Homepage layout. |
| `components/TradePage.tsx` | The layout every trade page shares. |
| `app/<trade>-answering-service/page.tsx` | One short file a trade page: it names the content file and hands it to the layout. |
| `app/about`, `app/contact`, `app/privacy`, `app/terms` | The four plain pages. |
| `app/tokens.css` | Colours, type and spacing. Same file as `brand/tokens/tokens.css`. |
| `app/globals.css` | All styling. |
| `components/` | The shared pieces: header, footer, ticket, bond grid, steps, pricing, questions. |
| `components/TrialRequest.tsx` | The "Request My 7-Day Free Trial" form that every trial button opens. |
| `components/ProductShot.tsx` | The call log and text message pictured at the top of the homepage and each trade page. |
| `components/SectionLink.tsx` | Menu links to "How it works", "Pricing" and "Questions". They scroll on the pages that have those sections and go to the homepage from the rest. |
| `public/owner/` | The owner photo on the About page, at two sizes. To change it, replace both files with pictures of the same shape (4 wide by 5 tall). |
| `app/fonts/` | Roboto Slab and Public Sans, served from the site, with their licences. |

## Settings read when the site is built

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_TRIAL_FORM_ENDPOINT` | The address of the Formspree form that receives trial requests. Left unset, it is the form set in `content/site.ts`. |
| `NEXT_PUBLIC_SIGNUP_URL` | The service's sign-up page. Once set, trial buttons go there and the request form is switched off. |
| `NEXT_PUBLIC_SITE_URL` | The live address of the site. Left unset, it is `https://tryfieldstone.com`, set in `content/site.ts`. |

To add a trade page: copy a trade's content file and rewrite it, add it to `content/trades.ts` and to `pagesWithSections` in `content/site.ts`, and copy one of the `app/<trade>-answering-service` folders, changing the content file it names.

The pre-launch checklist is in the README one folder up, in the project folder. That file is not part of the GitHub repository.
