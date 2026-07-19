# Personal Website

A minimal, white, Apple/visionOS "liquid glass" personal & research portfolio.
Pure HTML/CSS/JS — no build step, no frameworks — so it runs anywhere and
hosts for free on GitHub Pages.

## Files

| File | What it's for |
|------|----------------|
| `data.js` | **Edit this.** All your content: name, photo path, links, bio, news, publications, education. |
| `index.html` | Page structure. Only edit the `<title>`/`<meta description>` if you want. |
| `styles.css` | The liquid-glass look. Tweak colours in the `:root` variables at the top if you like. |
| `main.js` | Renders the page from `data.js`. No need to edit. |
| `assets/` | Put `profile.jpg` and `cv.pdf` here (see `assets/README.txt`). |
| `.nojekyll` | Tells GitHub Pages to serve files as-is. Leave it. |
| `CNAME` | Your custom domain. **Replace `yourdomain.com` with your real domain.** |

## Editing your content

1. Open `data.js` in any text editor.
2. Change the text inside the quotes.
3. To add a news item / publication / etc., copy one `{ ... }` block, paste it,
   and edit it (keep the commas between blocks).
4. Add your photo (`assets/profile.jpg`) and CV (`assets/cv.pdf`).

## Preview locally

Just double-click `index.html` to open it in your browser. That's enough for
most edits. (Optionally, from this folder you can run a local server:
`python -m http.server` then visit `http://localhost:8000`.)

## Deploy free on GitHub Pages

1. Create a **public** repository on GitHub. Two options for the name:
   - `your-username.github.io` → served at `https://your-username.github.io`, or
   - any name (e.g. `website`) → served at `https://your-username.github.io/website`.
2. Push these files to the repo (root of the repo, not a subfolder):
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)** → Save.
4. Wait ~1 minute; your site appears at the URL shown on that page.

## Use your purchased domain

1. Put your domain in the `CNAME` file (already in this repo). Replace
   `yourdomain.com` with e.g. `kristiansantos.com` (no `https://`, no trailing slash).
2. At your domain registrar, add DNS records:
   - For an **apex domain** (`yourdomain.com`), add four `A` records pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - For a **www subdomain** (`www.yourdomain.com`), add a `CNAME` record
     pointing to `your-username.github.io`.
3. In **Settings → Pages → Custom domain**, enter your domain and enable
   **Enforce HTTPS** (may take a little while to become available).

Yes — GitHub Pages hosting is free for public repositories, and using your own
custom domain with it is also free.

## Browser support

Uses `backdrop-filter` for the frosted glass, with a solid-white fallback for
browsers that don't support it, so it looks good and stays readable everywhere
(Chrome, Edge, Safari, Firefox, and mobile browsers).
