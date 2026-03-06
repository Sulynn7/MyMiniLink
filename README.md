# MyMiniLink

Minimalist multi-link profile page (Link-in-bio).

## Local development

- **Run a local server** so `data.json` loads correctly (e.g. `python -m http.server 8000` then open `http://localhost:8000`). Opening `index.html` as a file (`file://...`) will not load `data.json`.

## Deployment (e.g. GitHub Pages)

- **No localhost needed.** Deploy the folder as a static site; visitors open the site over HTTPS and `data.json` loads normally.
