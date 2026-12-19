# Website Growth & Conversion Audit

**Branch:** `feat/website-growth-conversion-audit`  
**Scope:** Source-level audit and low-risk content corrections.  
**Deployment:** Not performed.

## Changes implemented

- Updated the central course catalogue to reflect the confirmed school range of Classes 8–10 rather than 5–10.
- Split NDA, IMU-CET and Nursing into separate programme entries instead of grouping them under one combined label.
- Updated the programme cards to show those three offerings individually and route each to the enquiry section.
- Updated the enquiry form's programme selector to offer NDA, IMU-CET and Nursing separately.
- Removed the stale fixed “Admissions Open 2026–27” label in favour of “Enquire About Current Batches”.
- Aligned the homepage description and root-page organization description with the confirmed Classes 8–10 offering and the programme list.

## Findings requiring owner verification

1. **Fee data conflict:** The current Pricing component contains a published set of prices and crossed-out “original” prices. Those values conflict with other fee information previously supplied by the academy. No fee value was changed. Confirm every current fee, duration, discount and whether crossed-out prices are genuine before retaining or promoting them.
2. **Lead delivery:** The enquiry form is configured with a Google Apps Script endpoint. A source-level review cannot prove that the deployed endpoint currently accepts requests, sends notifications, or stores leads. Submit a controlled test enquiry and verify receipt in the destination mailbox/sheet before relying on it.
3. **Results and testimonials:** Student names, scores, rankings and result-year labels appear in the site's result assets, sitemap and machine-readable profile. Obtain current source documents and consent for each claim before reusing them in ads or rewriting the result pages.
4. **Business profile consistency:** The central business data and embedded organization schema contain address, coordinates, map link and opening hours. Confirm these against the academy's current Google Business Profile. The repository contains more than one Maps short link in project history.
5. **Current batch/admission status:** The stale fixed year label was removed. Keep admissions language evergreen unless the current intake period and availability are confirmed.
6. **SEO architecture:** The site is a client-rendered React/Vite SPA. Per-route metadata is set by React Helmet after JavaScript runs. Consider pre-rendering or server-side rendering if non-Google crawlers and reliable social previews are important; test before selecting an implementation.
7. **Image and sitemap hygiene:** The sitemap references image assets and describes student results. Check each URL returns successfully and that image captions and result claims match the actual asset.

## Recommended verification before merge

- Run `npm ci`, `npm run lint` and `npm run build` in a clean checkout of this branch.
- Test all programme cards and direct routes on mobile and desktop.
- Submit a controlled enquiry and verify the actual delivery destination.
- Validate structured data and sitemap URLs against the deployed site.
- Confirm fee schedule, result evidence, faculty credentials, opening hours and Google Maps listing with the academy owner.

## Safety boundary

This branch is separate from `master`. No merge, release or Firebase deployment was performed. Fee amounts and unverified academic claims were deliberately left unchanged.
