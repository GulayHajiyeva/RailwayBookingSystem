# Railway Booking System: architecture documentation

Static site. Pages are Markdown in `content/`, rendered in the browser. No build step. An internet connection is needed for the CDN libraries and font.

## Run locally
Unzip the folder, then double-click `index.html`. Or serve it:

    cd railway-docs
    python3 -m http.server 8000
Open http://localhost:8000. After editing Markdown, run `python3 build.py` so the version opened from disk is updated too. A served site reads the Markdown directly.

## Publish on GitHub Pages
1. Create a repository and push the contents of this folder to the `main` branch, including `.nojekyll`.
2. In Settings, then Pages, choose "Deploy from a branch", `main`, `/ (root)`.
3. Open the address GitHub shows after a minute or two.

## Edit
Change the Markdown files. Diagrams are `mermaid` code blocks; click one on the site to zoom and pan. When a name changes (table, endpoint, package), search all of `content/` and update every occurrence.
