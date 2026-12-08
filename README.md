# MCMC Industry Performance Report 2025: website

Website for the Malaysian Communications and Multimedia Commission (MCMC)
Industry Performance Report 2025. It is a static, multi-page site built with
[Vite](https://vite.dev) and plain JavaScript (no framework). Charts use
[Chart.js](https://www.chartjs.org); the report is also shown as a flipbook.

## Running it locally

You need **Node.js 20.19+ or 22.12+** (the minimum for Vite 8).

```sh
npm install      # first time only
npm run dev      # dev server with hot reload, at http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server (English). Edits reload in the browser. |
| `npm run dev:bm` | The same, as the BM preview (opens in BM, language switch on). |
| `npm run build` | Builds the site into `dist/`. |
| `npm run build:bm` | Builds the BM preview into `dist/bm/`. |
| `npm run preview` | Serves `dist/` so you can check a build before deploying. |

## Pages

| Page | Notes |
| --- | --- |
| `index.html` | Home page. Script: `src/main.js` |
| `chapters.html` | Grid of the 8 chapters. Script: `src/main.js` |
| `chapter.html` | One template for every chapter, picked by the URL hash (`chapter.html#chapter-3`) and filled from `src/data/chapters.js`. Script: `src/chapter.js` |
| `flipbook/reader.html` | The report as a flipbook (from `public/flipbook/`). `#page=N` opens it on PDF page N |
| `ipr25-report.pdf` | The full report, behind the nav's Download menu (from `public/`) |

Every page loads `src/main.js`, which brings in `src/style.css` and runs the
shared behaviour: the background video, the nav (with its Download menu) and
phone menu, the language switch, and the scroll reveal and line-draw
animations.

**Adding a page:** create the HTML file at the root *and* add it to
`build.rollupOptions.input` in `vite.config.js`. Otherwise `npm run build`
silently leaves it out.

## Project layout

```
index.html, chapters.html, chapter.html   pages
src/
  main.js            shared behaviour (imported by every page)
  chapter.js         chapter page
  highlights.js      Key Highlights 2025 cards and charts on chapter pages
  count-up.js        numbers counting up from 0
  circle-lines.js,   the chapter photos' reveal transitions
  spiral.js,
  swirl-dashes.js
  i18n.js            language (EN / BM), remembered for the visit
  style.css          all site styles
  data/              chapter text and images, highlights, BM text (ui-text.js)
  fonts/             self-hosted Figtree and Montserrat
images/              photos, chapter covers, backgrounds, background video
public/              copied to the site as-is:
  flipbook/          the flipbook (reader.html, css, js, page images)
  ipr25-report.pdf   the full report
  favicon.svg
  THIRD-PARTY-NOTICES.txt
```

## Languages

English is the pages' own text. BM text lives in `src/data/ui-text.js` (and
the `ms` fields in `src/data/`); entries marked `// draft` still need checking
by a BM speaker. The main site opens in English with a BM/EN switch; the
`/bm/` preview opens in BM.

## Flipbook

`public/flipbook/` is a self-contained reader (no build step). Its page images
were made from the report PDF at 300 dpi, in three sizes:
`assets/img/hd/` (2481 px wide, used when zoomed in), `assets/img/` (1489 px)
and `assets/img/thumbs/` (640 px). `js/pages.js` lists the pages and
`js/toc-data.js` holds the contents (printed page n is PDF page n + 6).

## Report PDF

`public/ipr25-report.pdf` is downloaded as
`MCMC-Industry-Performance-Report-2025.pdf`. GitHub refuses files over 100 MB,
so the original's photos are scaled to 200 dpi and saved as JPEG; text, fonts
and pages are unchanged.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site
and the BM preview and publishes `dist/` to GitHub Pages. Other branches don't
deploy. Asset URLs are relative (`base: './'` in `vite.config.js`), so the
build works from any address or subfolder.

## Third-party licences

The site includes Chart.js, StPageFlip (the flipbook's page turning) and the
Figtree and Montserrat fonts, all under open-source licences that require
their copyright notices to go with every copy. They are collected in
`public/THIRD-PARTY-NOTICES.txt`, which is published with the site; keep it.
