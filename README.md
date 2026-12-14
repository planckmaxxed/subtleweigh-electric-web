# Subtleweigh website — Codex version

The working static website, including the Giridhan ABB MOM case study, shared Arm/CoLab-inspired navigation, product pages, supplied artwork, local fonts and downloadable documents.

This branch is a separate implementation from `claude-version`. It uses HTML, CSS, browser JavaScript and a small Python page generator. There are no npm dependencies, Next.js runtime, environment variables or API credentials needed to run it.

## Run locally

Requirements: Python 3.10 or newer; Node.js 18 or newer for the existing automated tests. npm is only a convenience for the commands below. No `npm install` is necessary.

```sh
git clone --branch codex-version --single-branch git@gitlab.com:subtleweigh-electric/website.git
cd website
npm run dev
```

Open **http://localhost:4173/**. The preview server binds to localhost and is for development only. Alternatively, without npm:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Use an HTTP server rather than opening HTML files directly: browser modules require HTTP. The 15 generated pages are already committed, so a build is not required just to preview the handoff.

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

## Site appearance

The header theme switch remembers the selected appearance across pages. Careers has its own dark appearance. Dark mode uses the original artwork under `dist/assets/`. The build generates matching Light-mode image files under `dist/assets/light/` and the Light-mode stylesheets under `dist/light/`. To provide different artwork for Light mode, place the approved file under `tools/light-artwork/` using the same relative path and dimensions as the original. Palette and photo treatments are authored in `tools/light-overrides.css`.

## Where to make changes

| Area | Source |
| --- | --- |
| Page generation, shared footer and most page copy | `tools/build-concept.py` |
| Main navigation, menu hierarchy and search entries | `tools/navigation.py` |
| Giridhan case study, homepage feature and ABB relationship | `tools/giridhan.py` |
| Automation catalogue | `tools/automation.py` |
| Weighing page | `tools/weighing.py`, `tools/templates/weighing-content.html` |
| Engineering and manufacturing content | `tools/delivery.py`, `tools/manufacturing.py` |
| Homepage, panel and ArTu K starting templates | `tools/templates/` |
| Official symbol and generated logo framing | `tools/brand/logo.svg`, `tools/branding.py` |
| Styling | `dist/*.css` |
| Shared interactions, filters and enquiry drafts | `dist/site.js` |
| Menu/search interactions | `dist/navigation.js` |
| Panel and automation chapter scrolling | `dist/panels.js`, `dist/panel-navigation.js`, `dist/automation.js` |
| Gallery controls and playback | `dist/photo-gallery.js`, `dist/gallery-playback.js` |
| Weighing, ArTu K and Giridhan interactions | `dist/weighing.js`, `dist/artuk.js`, `dist/giridhan.js` |
| Images, local fonts, PDF/PPTX downloads | `dist/assets/` |
| Direct menu links, page bars, company hero, client strip, download links (applied after generation) | `tools/site_updates.py` |
| Page bars, company hero, client strip, download symbols | `dist/section-nav.*`, `dist/company-hero.*`, `dist/client-marquee.*`, `dist/download-icons.css` |
| Home page one-section-per-screen scrolling and side dots (desktop) | `dist/home-sections.css`, `dist/home-sections.js` |
| Careers (independent theme) | `tools/templates/careers.html`, `dist/careers.css`, `dist/careers.js`, `dist/assets/careers/` |
| Power overview opening picture | `dist/power-hero.css` |
| Section divider clean-up (all pages) | `dist/site-polish.css` |
| Contact page Hairline figure (MIT, local copy in `dist/vendor/hairline/`) | `dist/hairline.css`, `dist/hairline-figures.js` |

Edit page sources rather than generated `dist/*.html`, because the next build replaces those files. CSS and JavaScript in `dist/` are edited directly. Keep the source templates even where they contain older intermediate markup: the generator transforms them into the current pages.

## Pages

`index.html`, `solutions.html`, `power.html`, `panels.html`, `artuk.html`, `weighing.html`, `ws400.html`, `automation.html`, `engineering.html`, `industries.html`, `giridhan.html`, `company.html`, `resources.html`, `contact.html`, `careers.html`.

All routes are real `.html` files, including deep links such as `panels.html#mcc` and `giridhan.html#operating-record`. Preserve those paths and fragment IDs when moving to another framework.

## Deployment

Publish the **contents of `dist/`** on a static web host, preserving filenames and directory structure. Optional build command: `python3 -B tools/build-concept.py`; publish directory: `dist`. No server application or SPA fallback is required. Serve JavaScript modules with the correct MIME type and preserve the PDF/PPTX downloads. The repository root, build tools and documentation are not the public web root.

This handoff is source delivery; it does not configure hosting or deploy a production site. The legacy Next.js build settings from other branches do not apply here.

## Existing behavior to preserve

- Careers has its own class selector, ASCII mode and application review. Applicants can copy their details or open an email draft and attach their files manually. No files are uploaded or stored on a server.
- The enquiry form prepares a local review/download and opens an email draft. It does **not** send to a backend or upload attachments. Adding submission requires a separate implementation.
- Navigation search uses the local destination index; it does not search document contents.
- The Giridhan operating views are supplied presentation screenshots, not live dashboard connections.
- The homepage lighting illustration, manufacturing galleries and product chapter navigation remain interactive. The navigation overlay deliberately suspends chapter-scrolling input while open.
- Download links and certificates retain the supplied material and dates. Content and certificate renewals can be maintained in the page sources and `dist/assets/`.

## Handoff provenance

Prepared on 7 December 2026 from original static-site commit `bafb407e` (see `docs/handoff.json` for the full source revision). Copied runtime files are byte-identical to that working preview. Unused experiments, unused duplicate image versions, agent sessions, screenshots, local logs, Python caches and local-only asset-preparation scripts are excluded.

See [asset sources](docs/asset-sources.md) for provenance and font licensing. The source-repository revision is a provenance reference, not a commit in this repository. The Git parent of the handoff commit preserves the previous implementation, while `claude-version` remains a separate branch.
