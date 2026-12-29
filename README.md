# East Africa Safari Advisor

Astro + TypeScript starter implementation of the supplied v1 MVP brief. Designed for Vercel, Node 22+ and a mobile-first editorial safari journal experience.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Configuration before launch

Update `src/config.ts` with the approved brand name, domain, contact/privacy email, advisor persona, disclosure and verified operator details. Configure these Vercel environment variables:

- `WHATSAPP_NUMBER` — international number, digits only; used only server-side.
- `LEADS_WEBHOOK_URL` — deployed Google Apps Script web app URL.
- `LEADS_WEBHOOK_SECRET` — optional shared secret. Align the Apps Script verification implementation before enabling it.
- `PUBLIC_SITE_NAME`, `PUBLIC_ADVISOR_NAME` — optional WhatsApp message labels.

The site currently uses the working placeholder identity and domain from the brief. Do not launch until these are replaced.

## Content & photography

The starter data lives in `src/data/content.ts`. Expand it into validated JSON datasets for destinations, itineraries, routes, seasons and park fees. All current fee and permit numbers must be checked against official authorities and stored with source URLs and `checkedOn` dates. The sample content intentionally avoids inventing current fees or operator credentials.

**Photography is not supplied.** The brief prohibits AI-generated imagery. Add licensed, authentic, geographically accurate photographs under `src/assets/photos/`, use Astro image optimization, and maintain `IMAGES.md` with filename, page, scene, source URL and licence. The coloured hero/card image areas are deliberate placeholders, not launch-ready photography. No remote hotlinking is intended.

## Lead integration

The quote form is a five-step client-side form. `/api/leads` validates basic required fields, consent and honeypot, then forwards a payload to `LEADS_WEBHOOK_URL`. Complete rate limiting, origin/CSRF protection, robust validation, logging, webhook secret validation and retention/deletion workflows before production. The included Apps Script expects the 25-column Leads sheet in the order defined in the brief.

`/api/wa` redirects through a server-side endpoint and reads `WHATSAPP_NUMBER` from the environment. No WhatsApp number is embedded in client HTML.

## Scope status and launch blockers

This is a functional foundation, not a completed production content launch. It generates the destination, variant, itinerary, guide, Kilimanjaro and gorilla route families, plus both interactive tools and legal/utility pages. The 55 indexable URLs are represented by route templates and starter datasets, but the brief's minimum 700 words of unique copy per destination/itinerary, source-backed park fee/permit datasets, verified partner operators, image licensing log, automated content/HTML/photo QA, sitemap/robots, JSON-LD, complete analytics consent strategy and Lighthouse targets still require completion and verification.

No booking, payment, deposit or card collection exists in v1.
