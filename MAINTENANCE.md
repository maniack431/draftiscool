# openindex — Maintenance Guide

This site (`openindex.in`) is built using **Zola** (`0.21.0`) with custom templates, vanilla JavaScript, and custom SCSS compiled directly by Zola (`sass/main.scss` -> `public/main.css`).

---

## 1. Design Philosophy & Styling

- **Simple & Lightweight**: No third-party CSS frameworks or JS libraries. Pure white background (`#ffffff`), black ink/text/links (`#000000`), `#222222` subheads, `#555555` muted text, `#e5e5e5` hairline borders, `#f5f5f5` media surfaces, and a `#ff0073` accent reserved only for the `<3` in `openindex<3`.
- **Dark Theme Exception**: `templates/project-dark.html` keeps a dark terminal variant (`#0a0a0c` background, `#f3f2ee` ink, `#73abff` links) for `content/humane_enough/_index.md`.
- **Typography**:
  - **Inter** (`--font-sans`, weights `400;500;600;700`) for `h1`–`h6`, `.nav-brand`, `.project-title`, `.ledger-header`, `.about-label`, and `.feed-year`.
  - **Literata** (`--font-serif`, upright & italic, optical size `7..72`, weights `400..600`, fallbacks `Georgia, 'Times New Roman', serif`) for body text (`16px` base, `400` weight, `1.65` line-height; `1.05rem` in `.project-content`), navigation links, `.feed-row`, descriptions, captions, tables, lists, metadata, and footer.
  - **System Monospace** (`--font-mono`) for inline `code` and `kbd`.
- **Layout & Grids**:
  - **Base Container**: `.container` spans up to `max-width: 1200px; margin: 0 auto;` with fluid gutters (`--gutter-x: clamp(1.25rem, 4vw, 3.5rem)`).
  - **Homepage (`/` — Editorial Feed)**: Chronological index grouped by year (`.feed-year-group`: `88px` year column + full-row clickable `.feed-row` grid of `Month | Title | Description`), with no tags or filters.
  - **Wanderings (`/wanderings/`)**: Borderless 3-column `.project-grid` (`gap: 2.75rem 1.75rem`) of project cards plus the `.ledger-section` (`In Progress / Archive` table).
  - **Project / Essay Pages**: Single-column layout centered within `.project-single` (`max-width: 780px; margin: 0 auto;`).
- **Responsive Breakpoints**:
  - `1024px`: `.feed-row` stacks descriptions below the title; `.project-grid` switches to 2 columns; `.about-grid` switches to 1 column.
  - `640px`: `.feed-year-group` stacks the year above its entries; single-column `.project-grid`; stacked nav/footer; 1-column `.media-grid-2`; 2-column photo gallery tables.
  - `380px`: Tighter mobile padding and stacked `.about-table` rows.
- **Navigation & Footer (`templates/base.html`)**:
  - **Header**: `openindex<3` (links to `/`) on the left; **Wanderings** (`/wanderings/`) and **About** (`/about/`) on the right.
  - **Footer**: Plain uncolored `sahib<3` (`Literata`, `400`, `#000000`) on the left; **GitHub**, **Instagram**, **Email**, and **Repo ↗** links on the right.

---

## 2. Current Workarounds & Conventions

- **Back-Link Arrows (`.back-link::before`)**: `Literata` and fallback fonts align raw `←` glyphs differently from text. `.back-link` uses `display: inline-flex; align-items: center; gap: 0.35em; line-height: 1;` with a `::before` CSS-masked inline SVG arrow (`background-color: currentColor`). Do **not** include `←` inside `.back-link` HTML text or `extra.back_label`.
- **Optional Back-Link Override**: `templates/project-light.html` checks `section.extra.back_url` / `page.extra.back_url` (and `back_label`), defaulting to `/wanderings/` and `Wanderings`. For example, `content/plural/_index.md` sets `back_url = "/"` and `back_label = "Index"`.
- **Inline Arrows in Markdown**: Always include the trailing semicolon on HTML numeric entities—use `&#8594;` (not `&#8594`) to render `→`, as on `content/joint/_index.md`.
- **Manual Homepage & Wanderings Lists**: Both `templates/index.html` (chronological Editorial Feed) and `templates/wanderings.html` (card grid + ledger) are maintained directly in HTML. When adding a new project or essay, add its entry to `templates/index.html` (and `templates/wanderings.html` if it belongs in the visual grid).
- **Zola `get_url` Hot-Reload Bug**: Creating a **new** section directory (`content/<slug>/_index.md`) while referencing `@/<slug>/_index.md` from a template can cause a running `zola serve` (`0.21.0`) watcher to fail with `could not resolve URL`. Stop (`Ctrl+C`) and restart `zola serve` to rebuild the section index.
- **Checking Loaded Fonts**: Both `Inter` and `Literata` load from Google Fonts in `templates/base.html`. If text looks like Georgia/Times or system sans, verify via **DevTools → Computed → Rendered Fonts** (cache, offline mode, or ad-blockers can trigger fallbacks).

---

## 3. Image Handling & Grid Rules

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

## 4. Templates & Page Directory

- `templates/base.html`: Base HTML shell with Google Fonts (`Inter` & `Literata`), `.container` wrapper, simplified header (`openindex<3`, `Wanderings`, `About`), footer (`sahib<3` + external links), and `js/lightbox.js`.
- `templates/index.html`: Homepage (`/`) rendering the chronological **Index** editorial feed grouped by year (`2026`, `2025`), without tags or filters.
- `templates/wanderings.html`: `/wanderings/` page (via `content/wanderings/_index.md`) rendering the 3-column `.project-grid` (`01`–`06`) and `.ledger-section` (`In Progress / Archive` table).
- `templates/project-light.html`: Standard single-column centered template used for projects and essays; supports `extra.back_url` / `extra.back_label`, folds leading `#### [Back](...)` links into `.project-kicker`, and pairs consecutive media paragraphs into `.media-grid-2`.
- `templates/project-dark.html`: Extends `project-light.html` with `theme-dark` and `no-crop` (used by `content/humane_enough/_index.md`).
- `templates/about.html`: 2-column editorial bio (`Interdisciplinary Design`) and contact index table, linking back to `Index`.
- `templates/404.html`: Minimal error page with a direct link back home.
- `templates/shortcodes/gallery.html`: 3-column responsive table grid shortcode.
- `content/plural/_index.md`: Research paper **Postmodern Plurality** (`/plural/`), listed under **Feb 2025** on the homepage **Index** and using `back_url = "/"` / `back_label = "Index"`.

---

## 5. Running & Building the Site

Because this is a Zola project, you need the Zola CLI installed:
- **Local Development**: Run `zola serve` in the terminal to preview at `http://127.0.0.1:8080`. Restart it if you add a new `content/<slug>/` directory referenced by `get_url`.
- **Link & Site Check**: Run `zola check` to verify internal links and pages.
- **Production Build**: Run `zola build` to output the final static site into the `public/` directory.
