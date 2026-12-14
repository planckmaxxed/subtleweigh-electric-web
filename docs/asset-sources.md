# Asset sources

All assets needed by the delivered pages are in `dist/assets/`, including images selected after a click, photo-gallery frames, local fonts and downloadable documents. The handoff retains the working prepared files unchanged; raw archives and unused alternative renderings are not needed to build or run it.

- **Brand:** the supplied official SW symbol is retained unmodified at `tools/brand/logo.svg` and `dist/assets/logo.svg`. `tools/branding.py` changes only the root canvas framing for `logo-mark.svg` and `favicon.svg`.
- **Homepage illustration:** `assets/home/system-*-hq.webp` are the preferred original lighting states at native dimensions, encoded as high-quality WebP. The unused AI alternative is excluded.
- **Product and facility imagery:** the exact prepared images used in the working product pages, galleries and navigation are retained. Some existing product artwork was prepared or enhanced during the earlier site work; it should not be treated as an engineering drawing or independently verified photograph. Preserve existing image captions and source distinctions.
- **Giridhan:** four unmodified 1920 × 1080 PNG images from the supplied `SBL_ABB_Forum_2026.pptx`, in `assets/giridhan/`. Embedded `ppt/media/image12.png` maps to `production.png`, image13 to `consumption.png`, image14 to `process-conditions.png`, and image15 to `lab-results.png`. The case-study narrative was based on the supplied ABB Automation India Partner Forum 2026 deck and rehearsal materials. It identifies ABB as platform supplier, Subtleweigh as integrator and Giridhan as operator, with operation since December 2025. No quantified savings are inferred.
- **Technical and company documents:** supplied company profile, ISO certificate, WS-400 product information, ABB ArTu K presentation and authorisation certificate are retained as the actual linked PDF/PPTX files. Their scopes and dates are described in the pages.
- **Diagrams:** page-native HTML/SVG illustrations explain functional relationships and do not replace approved project drawings.
- **Font:** Manrope is served locally as WOFF2. Its SIL Open Font License is retained at `dist/assets/fonts/OFL.txt`.

- **African Natural Resources & Mines logo:** `dist/assets/clients/anrm.png`, supplied by the site owner on 10 December 2026 for the Industries references screen; used unmodified.

Brand, client logos, supplied photographs and vendor documents retain their original ownership. This repository does not grant a new open-source license to company or third-party content.

## Added December 2026

- `assets/site/building-front.webp`: Subtleweigh office building photograph, supplied by the company (1226 × 1226), with the perspective lean corrected so vertical edges are upright. Used, still, in the About us · Company hero.
- `vendor/hairline/index.js`: Hairline 0.5.1 by Lucas Marques, MIT licence (`vendor/hairline/LICENSE`), served locally. Used for the Contact page figure.
- `assets/automation/dcs-network-blue.webp`: illustration of a row of control cabinets on a network-line backdrop, supplied December 2026 (converted to WebP). Used for the Automation DCS chapter; the previous DCS photo now illustrates Remote I/O.
- `assets/site/mcc-lineup-blue.webp`: MCC line-up image with blue accent lighting, supplied December 2026 (converted to WebP). Used as the blended opening picture on the Power overview page.
- `assets/site/pelletising-beneficiation.jpg`: composite of two pelletising-disc photographs supplied for the Industries page. The overview photograph fills the frame and the equipment close-up is inset; the supplied scenes are retained with display-focused colour and scale adjustments.
