# Changes made

## Build and structure
- Fixed the failed build: removed the server routes (src/pages/api), which needed an adapter the repo did not have.
- Removed duplicate pages that claimed the same URL, the old thank-you pages and the old stylesheet.
- Moved the older guide and tool pages onto the same header, footer and styling as the rest of the site.

## Hero and images
- The hero photo is now picked before the page is drawn, so returning visitors no longer see leo1 flash first.
- Each photo has its own crop position.

## Phone number
- The number is no longer printed on the site. Buttons and links say "Call us" or "WhatsApp us" and still use 0706855633.

## Buttons and layout
- Consistent hover and keyboard-focus styles.
- Tighter header spacing on narrow desktop windows.

## Content
- Index pages now link to the destination, itinerary and guide pages.
- Removed internal "before launch" notes that visitors could see.
- Expanded the Privacy and Terms pages, and added a consent line to the quote form.
- The cost estimator uses the same daily price ranges as the rest of the site (please confirm them).

## Already in your repo before these edits
- Image links, phone number and WhatsApp links, call buttons, "Made by Lumen Labs" and the auto-updating year.

## Behaviour change
- The quote form opens WhatsApp. The old Google Sheet lead capture is no longer connected.

## Files changed
- Edited: src/pages/about/index.astro
- Edited: public/js/home.js
- Edited: src/layouts.astro
- Edited: src/layouts/Layout.astro
- Deleted: src/pages/about.astro
- Deleted: src/pages/api/leads.ts
- Deleted: src/pages/api/wa.ts
- Deleted: src/pages/disclosure.astro
- Deleted: src/pages/get-quotes.astro
- Edited: src/pages/get-quotes/index.astro
- Edited: src/pages/gorilla-trekking/[country].astro
- Edited: src/pages/guides/[slug].astro
- Edited: src/pages/guides/index.astro
- Deleted: src/pages/how-it-works.astro
- Edited: src/pages/index.astro
- Edited: src/pages/itineraries/[slug].astro
- Edited: src/pages/itineraries/index.astro
- Deleted: src/pages/privacy.astro
- Edited: src/pages/privacy/index.astro
- Edited: src/pages/safaris/[slug].astro
- Edited: src/pages/safaris/index.astro
- Deleted: src/pages/terms.astro
- Edited: src/pages/terms/index.astro
- Deleted: src/pages/thank-you/error.astro
- Deleted: src/pages/thank-you/sent.astro
- Deleted: src/pages/tools/migration-month-finder/index.astro
- Edited: src/pages/tools/safari-cost-estimator.astro
- Deleted: src/pages/tools/safari-cost-estimator/index.astro
- Deleted: src/styles.css
- Edited: src/styles/global.css

## How to apply
Copy the zip's contents into your repo, then delete every file marked "Deleted" above. Copying does not remove them.
