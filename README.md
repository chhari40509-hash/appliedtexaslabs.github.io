# Applied Texas Labs website (Jekyll, GitHub Pages)

## Structure
- `index.html` — Home (content from the Website Repositioning Plan)
- `about.md`, `consulting.html`, `innovation.md`, `partners.md`, `contact.html` — one file per menu page
- `consulting/*.md` — the six vertical pages (Discover, Intelligence, Engineering, Integration, Operations, Growth)
- `_data/nav.yml` — menu links (edit once, updates every page)
- `_data/consulting.yml` — the six vertical cards (used on Home and Consulting pages)
- `_layouts/default.html` — shared header, menu and footer
- `assets/css/style.css`, `assets/js/site.js`, `assets/images/`
- `.pages.yml` — configuration for the Pages CMS browser editor

## Deploy
1. Back up the old `index.html` (rename it, or rely on Git history), then upload everything in this folder to the repo root, replacing the old `index.html`. Keep your existing `CNAME` file.
2. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Wait 1–2 minutes and open https://www.appliedtexaslabs.com.

## Edit content from the browser
1. Go to https://pagescms.org and sign in with GitHub.
2. Install the app on the `appliedtexaslabs.github.io` repo and open it.
3. Edit pages, vertical cards and images; each Save commits to GitHub and the site rebuilds.

## Add a new page
Create `newpage.md` with front matter (`layout: default`, `title: ...`), then add it to `_data/nav.yml`.
