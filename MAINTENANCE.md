# Draft Portfolio - Maintenance Guide

This site is built using **Zola** (a static site generator) and follows an ultra-minimalist, HTML-first design philosophy inspired by minimalist sites like motherfuckingwebsite.com.

---

## 1. Design Philosophy & Styling

- **Swiss / Neo-Grotesque Contemporary & Lightweight**: Fast, minimal, no bloated third-party CSS frameworks, no JavaScript libraries. Built with clean, custom SCSS compiled directly by Zola (`sass/main.scss` -> `public/main.css`).
- **Typography**: Uses the Inter typeface via Google Fonts with system sans-serif fallbacks for crisp legibility (17px base size, responsive `clamp()` heading scale, tight line-height, and monospace accents for dates/metadata).
- **Layout Container**: Centered within `max-width: 820px; margin: 0 auto;`, with fluid mobile padding.
- **Mobile First & Responsive**:
  - Breakpoints at `640px` and `380px` ensuring comfortable touch targets, single-column project grids, flex-wrapping headers, and responsive table adaptation so photo grids never cramp on narrow phone screens.
- **Navigation & Footer**:
  - The split header in `templates/base.html` aligns brand on the left and organized nav links on the right.
  - The footer features a balanced split with designer focus on the left and `sahib <3` on the right.

---

## 2. Image Handling & Grid Rules

### Aspect Ratio & Cropping
- **Default 4:3 Crop**: Full-width project images and gallery grid thumbnails are styled with `aspect-ratio: 4 / 3; object-fit: cover;` to maintain uniform 4:3 framing.
- **Click to Enlarge (Lightbox)**: Clicking any image opens an in-place, full-screen lightbox overlay at original uncropped resolution with smooth backdrop blur. It closes on click, tap, or pressing the `Escape` key. No external browser tabs are opened.
- **Small Icons**: Inline utility icons (e.g. Creative Commons license icons) explicitly use `width="20"` so they remain natural size and are never forced into 4:3 blocks.

### The "Humane Enough" Exception
- Images on the **Humane Enough** page (`content/humane_enough/_index.md` via `templates/project-dark.html`) are exempted from the 4:3 crop.
- They render inside `<div class="no-crop">` and maintain their original, uncropped aspect ratios while scaling responsively to screen width.

### Image Grids
Grids are built with standard HTML tables:
- **Markdown Tables**: 3-column `<table>` rows with images wrapped in `.crop` blocks.
- **Gallery Shortcode**: You can also use the custom Zola shortcode in markdown:
  ```markdown
  {{ gallery(dir="/img/path/", images=["1.jpg", "2.jpg", "3.jpg"]) }}
  ```
  This will render a clean, 3-column responsive table with 4:3 cropped cells and click-to-enlarge links.

---

## 3. Templates & Page Directory

- `templates/base.html`: The base HTML shell containing the responsive meta tags, container wrapper, topbar navigation, and permanent right-aligned footer.
- `templates/index.html`: Homepage rendering the `<h1>Work</h1>` heading and a clean list (`<ul>`) of project links (with `<del>` strikethrough for WIP items).
- `templates/about.html`: Minimalist bio paragraph with direct contact/profile links.
- `templates/404.html`: Minimal error page with a direct link back to home.
- `templates/project-light.html`: Standard template for project entries.
- `templates/project-dark.html`: Project template for pages requiring uncropped images (Humane Enough).
- `templates/shortcodes/gallery.html`: 3-column responsive table grid shortcode.

---

## 4. Running & Building the Site

Because this is a Zola project, you need the Zola CLI installed:
- **Local Development**: Run `zola serve` in the terminal to view at `http://127.0.0.1:8080`.
- **Production Build**: Run `zola build` to output the final static site into the `public/` directory.
