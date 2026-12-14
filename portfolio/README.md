# Portfolio

Static site: `index.html` + `style.css` + `app.js`. All content lives in **`site.json`**.

## Edit
- Fill every `[BRACKETED]` placeholder in `site.json` (they show highlighted on the page).
- Videos/images go in `videos/` (or `images/`); point `media.video` / `reel.video` / `media.images` at them.
- Link-outs (YouTube etc.) in `media.video` show a "Watch" button; MP4 paths play inline.
- Delete an object in `experience` or `projects` to remove it. Case-study pages are generated from `projects[].case`.

## Preview
`python3 -m http.server 8000` then open http://localhost:8000 (must be served, not opened as a file).

## Demo clips
`python3 tools/render.py` re-renders the fictional "Sunday Citrus" template demo (needs ffmpeg).
