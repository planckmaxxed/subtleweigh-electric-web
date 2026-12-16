# Asset sources

All assets needed by the delivered pages are in `dist/assets/`, including images selected after a click, photo-gallery frames, local fonts and downloadable documents. The handoff retains the working prepared files unchanged; raw archives and unused alternative renderings are not needed to build or run it.

- **Brand:** the supplied official SW symbol is retained unmodified at `tools/brand/logo.svg` and `dist/assets/logo.svg`. `tools/branding.py` changes only the root canvas framing for `logo-mark.svg` and `favicon.svg`.
- **Homepage illustration:** `assets/home/system-*-hq.webp` are the preferred original lighting states at native dimensions, encoded as high-quality WebP. The unused AI alternative is excluded.
- **Product and facility imagery:** the exact prepared images used in the working product pages, galleries and navigation are retained. Some existing product artwork was prepared or enhanced during the earlier site work; it should not be treated as an engineering drawing or independently verified photograph. Preserve existing image captions and source distinctions.
- **Giridhan:** four unmodified 1920 × 1080 PNG images from the supplied `SBL_ABB_Forum_2026.pptx`, in `assets/giridhan/`. Embedded `ppt/media/image12.png` maps to `production.png`, image13 to `consumption.png`, image14 to `process-conditions.png`, and image15 to `lab-results.png`. The case-study narrative was based on the supplied ABB Automation India Partner Forum 2026 deck and rehearsal materials. It identifies ABB as platform supplier, Subtleweigh as integrator and Giridhan as operator, with operation since December 2025. No quantified savings are inferred.
- **Technical and company documents:** supplied company profile, ISO certificate, WS-400 product information, and ABB ArTu K authorisation certificate are retained as the actual linked PDF/PPTX files. Their scopes and dates are described in the pages.
- **Diagrams:** page-native HTML/SVG illustrations explain functional relationships and do not replace approved project drawings.
- **Font:** Manrope is served locally as WOFF2. Its SIL Open Font License is retained at `dist/assets/fonts/OFL.txt`.

- **African Natural Resources & Mines logo:** `dist/assets/clients/anrm.png`, supplied by the site owner on 10 December 2026 for the Industries references screen; used unmodified.

Brand, client logos, supplied photographs and vendor documents retain their original ownership. This repository does not grant a new open-source license to company or third-party content.

## Added December 2026

- `assets/home/panel-lineup.webp`: byte-identical homepage copy of the existing `assets/pcc-hero.webp` artwork. Light mode uses a separate bright studio edit, authored at `tools/light-artwork/home/panel-lineup.webp` and copied by the build into `assets/light/home/panel-lineup.webp`. The AI-assisted background replacement preserves the lineup composition, changing the navy environment to a pale studio floor and backdrop. Other product pages retain their existing artwork.
- `assets/site/dri-night.webp`: supplied photograph of the DRI installation in rain at night, from `the_brand/photos/application/dri/IMG_20250410_183629.jpg`. Reuses the prepared 2400 × 1083 WebP from the DRI story project. The original prepared image remains unchanged. The homepage now uses `assets/site/dri-night-straightened.webp`, an AI-assisted perspective-corrected edit made on 15 December 2026 to straighten the frame towers and level the main platform. It is a presentation edit, not an engineering record; the caption identifies the perspective correction. The section adds only a contrast overlay, with no CSS rotation. Its light-theme copy is identical.
- `assets/site/building-front.webp`: Subtleweigh office building photograph, supplied by the company (1226 × 1226), with the perspective lean corrected so vertical edges are upright. Used, still, in the About us · Company hero.
- `vendor/hairline/index.js`: Hairline 0.5.1 by Lucas Marques, MIT licence (`vendor/hairline/LICENSE`), served locally. Used for the Contact page figure.
- `assets/automation/dcs-full-navy-studio.webp` is the three-bay Automation overview illustration from `the_brand/photos/plc_dcs_scada/ai/`. The studio view reconstructs the cabinet roof and plinth from supplied stills and footage. The Remote I/O section uses a separate two-bay illustration.
- The DCS panels section uses two unmodified photographs from `the_brand/photos/plc_dcs_scada/`. `assets/automation/dcs-io.jpeg` comes from `IMG_20250405_192844.jpeg` and `assets/automation/dcs-bays.jpeg` from `IMG_20250312_171641.jpeg`.
- `assets/site/mcc-lineup-blue.webp`: MCC line-up image with blue accent lighting, supplied December 2026 (converted to WebP). Used as the blended opening picture on the Power overview page.
- `assets/site/pelletising-beneficiation.jpg`: composite of two pelletising-disc photographs supplied for the Industries page. The overview photograph fills the frame and the equipment close-up is inset; the supplied scenes are retained with display-focused colour and scale adjustments.

### About us
- `assets/company/kolkata.webp` is a WebP encoding of the existing `assets/site/building-front-2.png`. The two assembly views, `top_view_1.webp` and `floor_view_2.webp`, are web copies of the corresponding original JPGs from `the_brand/photos/premises/electrical_shop_floor/`.
- `assets/company/iso-9001.png` is a first-page rendering of the linked DNV certificate. The ABB preview and PDF are the same documents used on the ArTu K page. The ABB document covers 1 February through 31 December 2026.
- Establishment and staffing figures come from the supplied company profile. The production count is part of the team total. The relationship with ABB began in 2000 according to slide 3 of `the_brand/presentations/abb_event/08_final/SBL_ABB_Forum_2026.pptx`. The narrative and quotations draw on `13_Short_And_Sweet_Rehearsal_Edition.docx` in the same directory. Equipment illustrations are conceptual.

### ABB ArTu K

- Technical content comes from ABB’s 1 August 2024 partner slides (20240801-WK-002), with additional catalogue material for separation and verification. The partner document is a private reference and is excluded from the web root, search and downloads. Do not include internal equipment photography, kit drawings or assembly artwork in a release.
- The comparison of forms uses the compartment relationships on printed page 1/30 (PDF page 30) of the ABB ArTu-K Distribution Switchgear Technical Catalogue (WK-001). The diagrams are original schematics. The range shown is limited to the five forms in partner slide 5. The breaker examples follow slides 19–20. Keep the catalogue outside the web root.
- The closed exterior in `assets/artuk-exterior.jpg` is the original JPEG embedded on slide 2. The site draws its own conceptual diagrams using the local Hairline geometry helpers. These illustrations show relationships, not dimensions or manufacturing detail.
- Source map: electrical and enclosure tables (4–5), verification and optional performance (6–7), finish codes (8), functional zones (10), doors and separation examples (14–21), busbar positions and lineup routing (22–24), adjacent cubicles (25), busbar ranges (26) and room layout (28). Swatches are screen approximations. The corner detail comes from the U-shaped example. The ambiguous seismic standard designation on slide 4 is omitted.
- The separate authorisation is the original ABB India system integrator certificate for Subtleweigh. Check for renewal after 31 December 2026 across ArTu K, Company, Power, navigation and Resources.
- The two verification diagrams are original illustrations based on pages 107–108 of the ArTu-K Distribution Switchgear Technical Catalogue (WK-001). The verification methods and additional test figures follow partner slides 6–7.
