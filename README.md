# SnapSL Landing, Beta & Privacy Policy Site

Public static site for **SnapSL** (`https://snapsl.dglabs-ai.dev`, `/beta` and `/privacy`), deployed automatically to GitHub Pages on every push to `main`.

- No build step: `index.html`, `beta/index.html`, `privacy/index.html`, one `styles.css`, one `app.js`, and `theme.js` (applies a saved Light or Dark choice before paint).
- English text lives in the HTML. Indonesian lives in the `ID` table in `app.js`, keyed by `data-i18n`.
- A strict Content-Security-Policy is set in each page: no inline styles or scripts, nothing loaded from other hosts, no trackers.
- When a page, style or script changes, bump the `?v=` value in the three pages and `ASSET_VER` in `app.js`.
- Facts on the site (limits, what leaves the phone) come from the app repository: `docs/ROADMAP.md` and `docs/privacy/data-flow.md`. Change them there first.

Preview locally: `python3 -m http.server` in this folder, then open `http://localhost:8000`.
