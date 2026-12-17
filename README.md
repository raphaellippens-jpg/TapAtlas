# AtlasTap — Offline GitHub Edition 🌍

This version bundles the map geometry and country/capital dataset locally. It does **not** call REST Countries, GitHub raw files, Leaflet, or any map CDN/API at runtime.

## Files
- `index.html`
- `styles.css`
- `app.js`
- `countries.json` (bundled map polygons, country names, localized capital names and regions)

## GitHub Pages
1. Extract this ZIP.
2. Upload all five files directly into the root of your GitHub repository.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Open the published site. GitHub Pages needs internet to initially download the website, but after it is loaded the quiz's map and data are local. For fully offline use, save/download the site files to your device and open them through a local static web server; some browsers restrict `fetch()` from `file://`.

## Features
- Europe, Asia, North America, South America, Oceania, Africa and World.
- English, Dutch and French interface, country names and capital names.
- Find-country map mode and country-plus-capital typing mode.
- Correct/incorrect history, score, accuracy, streak, retry incorrect answers.
- Microstates excluded from capital questions.
- Progress saved in browser local storage.

## Offline note
The map and country data are bundled in `countries.json`; the website itself makes no runtime network requests. Fonts use system fallbacks; there are no external font or script dependencies. Dataset coverage is 171 countries/territories available in the bundled source. A few naming conventions may differ by language or source.
