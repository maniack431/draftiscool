# openindex — Maintenance Guide

This site (`openindex.in`) is built using **Zola** (a static site generator) with custom templates, vanilla JavaScript, and custom SCSS compiled directly by Zola (`sass/main.scss` -> `public/main.css`).

---

## 1. Design Philosophy & Styling

- **Editorial & Lightweight**: No third-party CSS frameworks or JS libraries. Fast, minimal markup with a print-inspired editorial aesthetic on a warm paper palette (`#f7f6f2` background, `#0c0c0b` ink, `#dcdad1` hairline rules) and a dark theme variant (`#0a0a0c` background, `#f3f2ee` ink) for `templates/project-dark.html`.
- **Typography**:
  - **EB Garamond** (`--font-serif`, normal & italic, weights 400–600) for `h1`–`h4` headings, masthead brand, `.project-lead`, homepage card titles/descriptions, `.ledger-title`, `.about-bio`, and `.footer-left`.
  - **Inter** (`--font-sans`, `16px` base size, `1.75` line-height) for body prose, navigation, labels, captions, and `tabular-nums` dates/indices.
- **Layout & Grids**:
  - **Base Container**: `.container` spans up to `max-width: 1440px; margin: 0 auto;` with fluid horizontal gutters (`--gutter-x: clamp(1.25rem, 3.5vw, 4rem)`).
  - **Homepage Grid**: `.project-grid` is a ruled 3-column index grid with flush outer edges, hairline column/row dividers, and `--grid-pad` track sizing so all three columns maintain identical image widths.
  - **Project Pages**: Single-column layout centered within `.project-single` (`max-width: 820px; margin: 0 auto;`), with full-width prose and media inside the column.
- **Responsive Breakpoints**:
  - `1024px`: Switches the homepage `.project-grid` to 2 columns and `.about-grid` to 1 column.
  - `640px`: Single-column homepage cards, stacked navigation/footer, 1-column `.media-grid-2`, and 2-column photo gallery tables.
  - `380px`: Tighter mobile padding and stacked `.about-table` rows.
- **Navigation & Footer**:
  - `templates/base.html` renders a static masthead header (`openindex<3` on the left, links on the right) and a split colophon footer (`Sahib Singh — Inter/Antidisciplinary Design` on the left, email link on the right).

---

## 2. Image Handling & Grid Rules

### Aspect Ratio & Cropping
- **Default 4:3 Crop**: Card thumbnails, standalone `width="800"` images, `.media-card` figures, and `.crop` gallery cells use `aspect-ratio: 4 / 3; object-fit: cover;` without image borders.
- **Full-Width Uncropped (`width="100%"`)**: Images with `width="100%"` preserve their natural aspect ratio (`object-fit: contain`, `max-height: 62vh`).
- **Click to Enlarge (Lightbox)**: Handled by `static/js/lightbox.js`. Clicking any image link or standalone content image opens an in-place full-screen overlay at original resolution; it closes on click, tap, or `Escape`.
- **Small Icons**: Inline utility icons (e.g. Creative Commons license icons) explicitly use `width="20"` so they remain `20px × 20px` inline elements.

### The "Humane Enough?" Exception (`no-crop`)
- `content/humane_enough/_index.md` uses `templates/project-dark.html`, which adds `theme-dark` to `<body>` and `no-crop` to `<article class="project-content">`.
- Inside `.no-crop`, images keep their original uncropped aspect ratios (`max-height: 62vh`) and do not get paired into `.media-grid-2`.

### Image Grids
- **HTML / Markdown Tables**: 3-column `<table>` rows (or 2-column rows when `<= 2` cells) with images wrapped in `.crop` blocks.
- **Consecutive Media Paragraphs**: In `templates/project-light.html`, consecutive single/multi-image paragraphs (outside `.no-crop` and without `width="100%"`) are automatically paired into a 2-column `.media-grid-2` figure grid.
- **Gallery Shortcode**: Use the custom Zola shortcode in markdown:
  ```markdown
  {{ gallery(dir="/img/path/", images=["1.jpg", "2.jpg", "3.jpg"]) }}
  ```
  This renders a 3-column `<table>` with 4:3 `.crop` cells and click-to-enlarge links.

---

## 3. Templates & Page Directory

- `templates/base.html`: Base HTML shell with Google Fonts (`EB Garamond` & `Inter`), `.container` wrapper, masthead navigation, colophon footer, and `js/lightbox.js`.
- `templates/index.html`: Homepage rendering the **Wanderings** header, ruled 3-column `.project-grid` (`01`–`06`), and `.ledger-section` (`In Progress / Archive` table).
- `templates/project-light.html`: Standard single-column centered project template; folds leading `#### [Back](...)` links into `.project-kicker` and pairs consecutive media paragraphs into `.media-grid-2`.
- `templates/project-dark.html`: Extends `project-light.html` with `theme-dark` and `no-crop` (used by `content/humane_enough/_index.md`).
- `templates/about.html`: 2-column editorial bio and contact index table.
- `templates/projects.html`: Legacy `/work/` index list.
- `templates/references.html`: References page embedding an external GitHub Gist.
- `templates/404.html`: Minimal error page with a direct link back home.
- `templates/shortcodes/gallery.html`: 3-column responsive table grid shortcode.

---

## 4. Running & Building the Site

Because this is a Zola project, you need the Zola CLI installed:
- **Local Development**: Run `zola serve` in the terminal to preview at `http://127.0.0.1:8080`.
- **Link & Site Check**: Run `zola check` to verify internal links and pages.
- **Production Build**: Run `zola build` to output the final static site into the `public/` directory.
