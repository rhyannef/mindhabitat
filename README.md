# Mind & Habitat Project — starter website

A responsive, static website starter for the Mind & Habitat environmental psychology and environmental justice project.

## What's included

- `index.html` — homepage and initial section structure
- `map.html` — interactive map page
- `css/styles.css` — earthy visual system and responsive layout
- `js/main.js` — mobile navigation and footer year
- `data/locations.js` — sample map records (clearly marked placeholders)
- `js/map.js` — Leaflet map and clickable popups

## Run it locally

You can open `index.html` directly in a browser for a quick preview. For a local server, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named `mind-and-habitat`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then Save.
6. Wait for the deployment to finish. Your site URL will look like `https://YOUR-USERNAME.github.io/mind-and-habitat/`.

GitHub Pages on GitHub Free requires a public repository. The published site is public, so do not commit private information, unpublished participant data, or anything you do not want publicly accessible.

## Before publishing research content

The map currently contains illustrative placeholders, not verified case studies. Replace each entry in `data/locations.js` with a source you have read and checked. Include the study/report title, authors or organization, year, location, what was measured, key finding, limitations, and a direct source URL. Avoid presenting correlation as causation.

## Notes

- The map uses Leaflet and OpenStreetMap tiles via public CDNs, so an internet connection is required for the map.
- Google Fonts are loaded online. If you want a fully self-contained site, download and self-host licensed font files.
- The homepage image is a remote Unsplash image; replace it with an appropriately licensed image or your own image before final publication.
