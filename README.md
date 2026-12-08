# ORION.DIGITAL — Independent Creative & Digital Studio

Quang Studio-inspired monochrome editorial website for **ORION.DIGITAL**, preserving your original OD monogram logo, all 15 digital services with 3-tier USD ($) packages, all 6 portfolio case studies, and GitHub Pages static compatibility.

## Owner Configuration (`assets/js/config.js`)
- `websiteUrl`: Set your production domain or GitHub Pages URL before launch.
- `contact.businessEmail` & `contact.whatsappNumber`: Enable direct Email/WhatsApp enquiry dispatch.
- `social.*` & `fiverrGigs.*`: Add external profile and Fiverr gig URLs (unconfigured links remain hidden).
- `testimonials`: Add owner-verified testimonials (section remains hidden while empty).

## Regenerating Static Subpages
After editing `assets/js/services-data.js` or `assets/js/portfolio-data.js`, run:
```bash
node scripts/build-pages.mjs
```
