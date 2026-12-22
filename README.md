# SnapSL Landing, Beta & Privacy Policy Site

Public static site for **SnapSL** (`https://snapsl.dglabs-ai.dev`, `/beta` and `/privacy`), deployed automatically to GitHub Pages on every push to `main`.

- Plain files: `index.html`, `beta/index.html`, `privacy/index.html`, one `styles.css`, one `app.js`, and `theme.js` (applies a saved theme and language choice before paint).
- Each language has its own address, so search engines can list both: English at `/`, Indonesian at `/id/`. English text lives in the HTML. Indonesian lives in `i18n/id.json`, keyed by `data-i18n`; text that script draws has both languages in `app.js`.
- **Never edit `id/` by hand.** Run `python3 tools/build_id.py` after changing an English page or a translation. The deploy stops if `id/` is out of date.
- A new page also goes into `sitemap.xml` and `PAGES` in `tools/build_id.py`. Update `lastmod` when a page's content changes.
- The store buttons are our own design. When a store listing is public, link to it and switch to the official badge.
- A strict Content-Security-Policy is set in each page: no inline styles or scripts, nothing loaded from other hosts, no trackers.
- When a page, style or script changes, bump the `?v=` value in the English pages and `404.html`, and `ASSET_VER` in `app.js`, then rebuild `id/`.
- Facts on the site (limits, what leaves the phone) come from the app repository: `docs/ROADMAP.md` and `docs/privacy/data-flow.md`. Change them there first.

Preview locally: `python3 -m http.server` in this folder, then open `http://localhost:8000`.
