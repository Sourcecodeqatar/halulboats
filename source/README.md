# Source — how the deliverables are generated

Everything here regenerates a deliverable. Nothing is hand-edited output.

## `profile/` — the Company Profile PDF
```
cd source/profile
python3 build.py                       # writes profile.html
python3 render.py profile.html ../../files/Halul-Boats-Company-Profile-2026.pdf
```
- `build.py` — page content, the design system (CSS) and the illustrations
- `lib/art.py` — reusable vector pieces: hull, topside, engines, swells
- `render.py` — Playwright headless Chromium → A4 PDF, plus overflow checks

Requires Python with `playwright` (`pip install playwright && playwright install chromium`).
The document is fully vector apart from the logo; there are no photographs in it.

## `site-generator/` — both website layouts
```
cd source/site-generator
node build.js ../../layout-a ../ '' a ../layout-b/index.html
node build.js ../../layout-b ../ '' b ../layout-a/index.html
```
- `data.js` — all site content in one place
- `build.js` — emits 16 pages per layout; the 4th argument is the skin (`a` or `b`)

Change content in `data.js` and both layouts stay in step.
