# Percent Linux website

Static site, no build step needed to serve it. Preview with `python3 -m http.server`.

- `tools/build.py` writes the HTML pages (edit text there, then run it)
- `tools/art.py` renders the artwork in `assets/art` (needs numpy and Pillow)
- `art.js` engraves the artwork in the browser, `app.js` runs the interactions
- Fonts are self-hosted under the SIL Open Font License (`assets/fonts`)
