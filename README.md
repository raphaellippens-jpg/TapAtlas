# AtlasTap 🌍

A static, responsive geography quiz website. It is designed to be hosted on **GitHub Pages**.

## Features
- Seven chapters: Europe, Asia, North America, South America, Oceania, Africa and World.
- Three interface/answer languages: English, Dutch and French.
- Two quiz modes:
  - **Find country:** a country name is shown; click its shape on the map.
  - **Name + capital:** a country is highlighted; type both its name and capital.
- Separate correct/incorrect history, score, accuracy, streak and retry for incorrect answers.
- Microstates are excluded from capital questions.
- Responsive layout for iPad, tablet, desktop and mobile.
- Progress is saved in the browser's local storage on that device.

## Run locally
Open `index.html` in a browser while connected to the internet. The map and country data are loaded from public sources, so an internet connection is required.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Extract this ZIP file.
3. Upload **the contents** of the `AtlasTap` folder to the repository's root (so `index.html` is at the top level).
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site.

## Data sources and notes
- Country shapes: `datasets/geo-countries` GeoJSON.
- Country names, capitals, regions and translations: REST Countries API.
- Map rendering: Leaflet.
- No backend or account is required. Progress stays in the current browser/device.

### Notes
- Country/capital spelling accepts common English, Dutch and French country names, but capital-name checking uses the source's capital name. Some proper-name spellings and disputed territories can vary between sources.
- The microstate exclusion list is Vatican City, Monaco, San Marino, Liechtenstein, Andorra and Malta. Malta is excluded here as requested by the quiz's microstate rule.
- The app depends on third-party public data and CDN services being reachable.
