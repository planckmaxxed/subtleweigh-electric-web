# Subtleweigh website

The working static website, including the Giridhan ABB MOM case study, shared Arm/CoLab-inspired navigation, product pages, supplied artwork, local fonts and downloadable documents.

The `main` branch contains the static site. It uses HTML, CSS, browser JavaScript and a small Python page generator. The browser libraries are served locally.

## Run locally

Requirements: Python 3.10 or newer; Node.js 18 or newer for the existing automated tests. npm is only a convenience for the commands below. No `npm install` is necessary.

```sh
git clone --branch main --single-branch git@gitlab.com:subtleweigh-electric/website.git
cd website
npm run dev
```

Open **http://localhost:4173/**. The preview server binds to localhost and is for development only. Alternatively, without npm:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Use an HTTP server rather than opening HTML files directly: browser modules require HTTP. The generated pages in `dist/` are ready to preview.

## Edit, build and verify

```sh
npm run build
npm run check
npm test
```

Equivalent commands:

```sh
python3 -B tools/build-concept.py
python3 -B tools/check-site.py
python3 -B tools/check-assets.py
node --test tests/*.test.mjs
```

The page generator uses only Python's standard library. `check-site.py` checks HTML links, local assets, anchors and duplicate IDs. `check-assets.py` also checks CSS URLs, JavaScript imports, gallery images and dynamically selected product images. Tests cover photo-gallery playback and the panel chapter-scrolling model. Browser verification remains necessary for responsive layouts and interaction changes.

**Do not delete `dist/` before building.** It contains both generated HTML and authored CSS, JavaScript and prepared assets. A build rewrites HTML and prepares logo framing; it does not recreate every asset from raw source material. No files outside this repository are required to build or run the site.

The optional browser checks require Playwright with Chromium. With the local server running, run `mkdir -p review/images` and then `BASE=http://localhost:4173/ node tools/verify-preview.cjs`. Substitute `verify-scroll.cjs` or `verify-panels.cjs` for targeted checks. The scripts write local reports and captures under `review/`.

## Site appearance

The header theme switch remembers Dark, Light or High Contrast across pages. Dark mode uses the original artwork under `dist/assets/`. The build generates matching Light-mode image files under `dist/assets/light/` and the Light-mode stylesheets under `dist/light/`. To provide different artwork for Light mode, place the approved file under `tools/light-artwork/` using the same relative path and dimensions as the original. Palette and photo treatments are authored in `tools/light-overrides.css`.

## Where to make changes

| Area | Source |
| --- | --- |
| Page generation, shared footer and most page copy | `tools/build-concept.py` |
| Playground, plant tour, SW-OS and games | `tools/templates/fun.html`, `dist/fun/plant.html` and the modules in `dist/fun/` |
| Shared design and page refinements | `tools/identity.py`, `tools/refinements/`, `dist/identity/` and `dist/theme.js` |
| Main navigation, menu hierarchy and search entries | `tools/navigation.py` |
| Giridhan case study, homepage feature and ABB relationship | `tools/giridhan.py` |
| Automation catalogue | `tools/automation.py` |
| Weighing catalogue and product pages | `tools/weighing.py`, `tools/templates/weighing-content.html`, `dist/weighing/catalogue.css`. The existing WS-400 detail page is in `tools/build-concept.py`. |
| Engineering and manufacturing content | `tools/delivery.py`, `tools/manufacturing.py` |
| Homepage, panel and ArTu K starting templates | `tools/templates/` |
| Official symbol and generated logo framing | `tools/brand/logo.svg`, `tools/branding.py` |
| Styling | `dist/*.css` |
| Shared interactions, filters and enquiry drafts | `dist/site.js` |
| Menu/search interactions | `dist/navigation.js` |
| Panel and automation chapter scrolling | `dist/panels.js`, `dist/panel-navigation.js`, `dist/automation.js` |
| Gallery controls and playback | `dist/photo-gallery.js`, `dist/gallery-playback.js` |
| Weighing, ArTu K and Giridhan interactions | `dist/weighing.js`, `dist/artuk/guide.js`, `dist/giridhan.js` |
| ArTu K content, diagrams and themes | `tools/templates/artuk.html`, `dist/artuk/drawings.js`, `dist/artuk/guide.css` |
| Images, local fonts, PDF/PPTX downloads | `dist/assets/` |
| Company page and artwork | `tools/templates/company.html`, `dist/company/about.css`, `dist/company/about.js` |
| Header monograms and Company identity sequence | `tools/identity.py`, `dist/weighing/monograms.js`, `dist/weighing/monograms.css`, `dist/weighing/logo-themes.js` |
| Direct menu links, page bars, client strip, download links (applied after generation) | `tools/site_updates.py` |
| Page bars, client strip, download symbols | `dist/section-nav.*`, `dist/client-marquee.*`, `dist/download-icons.css` |
| Home page one-section-per-screen scrolling and side dots (desktop) | `dist/home-sections.css`, `dist/home-sections.js` |
| Careers | `tools/templates/careers.html`, `dist/careers.css`, `dist/careers.js`, `dist/assets/careers/` |
| Power overview opening picture | `dist/power-hero.css` |
| Section divider clean-up (all pages) | `dist/site-polish.css` |
| Contact page Hairline figure (MIT, local copy in `dist/vendor/hairline/`) | `dist/hairline.css`, `dist/hairline-figures.js` |

Edit page sources rather than generated `dist/*.html`, because the next build replaces those files. CSS and JavaScript in `dist/` are edited directly. Keep the source templates even where they contain older intermediate markup: the generator transforms them into the current pages.

## Pages

`index.html`, `solutions.html`, `power.html`, `panels.html`, `artuk.html`, `weighing.html`, `ws400.html`, `liw.html`, `sff.html`, `rvf.html`, `bw.html`, `sfm.html`, `blms.html`, `swc64.html`, `automation.html`, `engineering.html`, `industries.html`, `giridhan.html`, `company.html`, `resources.html`, `contact.html`, `careers.html`, `fun.html`.

All routes are real `.html` files, including deep links such as `panels.html#mcc` and `giridhan.html#operating-record`. Preserve those paths and fragment IDs when moving to another framework.

## Deployment

Publish the **contents of `dist/`** on a static web host, preserving filenames and directory structure. Optional build command: `python3 -B tools/build-concept.py`; publish directory: `dist`. No server application or SPA fallback is required. Serve JavaScript modules with the correct MIME type and preserve the PDF/PPTX downloads. The repository root, build tools and documentation are not the public web root.

When replacing an older release, remove the retired ABB partner PDF and internal ArTu K artwork from the host and any asset cache. Use a clean release of the current dist tree.

### Website form delivery

Run `npm ci` for the server dependencies. Netlify builds and publishes the site from main and deploys both endpoints in netlify/functions. The static preview alone cannot accept submissions.

1. Make a private standalone Apps Script from `integrations/WebsiteInbox.gs` under the company Drive owner. In that private copy set OWNER_EMAIL, the two spreadsheet IDs and the folder ID. Use separate sheets named Enquiries and Applications with the headers shown below.
2. Run setup and authorize the script. Set the resulting SHA-256 fingerprint as SW_INBOX_SHA256 for Netlify production functions and redeploy. Never transfer the raw key from Script Properties.
3. Run connect once. Check the two time triggers, submit a clearly labelled test to each form and run collectForms to check the sheets, folder and team inboxes. The daily summary runs around 6 pm Kolkata time. The first summary includes rows from initial setup.
4. The script fetches new items every five minutes. Successful delivery removes the private Netlify payload and leaves a one-way reference for retry protection. A failed delivery retries automatically. Check script executions and the Notification column if delivery stalls. Keep the logs append-only and use filter views rather than sorting or deleting rows, as the summary tracks the last processed row.

Enquiries columns in order are Received (IST), Name, Organisation, Email, Phone, Area, Project location, Requirements, Documents listed, Reference, Notification.

Applications columns in order are Received (IST), Name, Email, Role, Class, Portfolio links, Question, Response, Drive folder, Reference, Notification.

## Existing behavior to preserve

- Careers has its own class selector, ASCII mode and application review. Applicants review details before sending links and up to five files (4 MB combined). Use a link for larger samples.
- The enquiry form supports review, download and submission. Its documents field lists files to email separately.
- Navigation search uses the local destination index; it does not search document contents.
- The Giridhan operating views are supplied presentation screenshots, not live dashboard connections.
- The homepage lighting illustration, manufacturing galleries and product chapter navigation remain interactive. The navigation overlay deliberately suspends chapter-scrolling input while open.
- Download links and certificates retain the supplied material and dates. Content and certificate renewals can be maintained in the page sources and `dist/assets/`.

## Handoff provenance

The first static handoff was prepared on 7 December 2026 from original static-site commit `bafb407e` (see `docs/handoff.json` for the full source revision). The checksums in that file describe the original handoff. Subsequent commits update the website and its assets. Unused experiments, unused duplicate image versions, agent sessions, screenshots, local logs, Python caches and local-only asset-preparation scripts are excluded.

See [asset sources](docs/asset-sources.md) for provenance and font licensing. The source-repository revision is a provenance reference, not a commit in this repository. The previous Next.js implementation remains in the Git history before the first static handoff.

### Search and Documents

The build assembles the shared index from the navigation, plant guides, technical sections and file records in `tools/catalogue.py`. It writes `dist/library-data.js`. PDF previews and project packs use the local PDF.js and JSZip distributions and their license notices in `dist/vendor/library/`.

When updating documents, keep the download originals intact. Update page counts, page topics and certificate dates in `tools/catalogue.py`. For a changed PowerPoint, export a matching static preview PDF as well. Run `python3 -B tools/index-pdfs.py` with Poppler's `pdftotext` installed to refresh `tools/library-terms.json`. A normal build uses the stored terms and needs no Poppler installation.

After building, try `resources.html?doc=lt&page=8` and `resources.html?doc=profile&page=22`. Verify that the page topics match the originals and that the ZIP contains the selected files.
