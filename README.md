# Situated Complementarity @ CHI 2027: workshop website

A plain static site (HTML + CSS + a little JS) with no build step. It can be hosted on GitHub Pages.

```
CHI 2027/
├── index.html            ← all page content lives here
├── assets/css/style.css  ← colors and layout (theme variables at the top)
├── assets/js/main.js     ← mobile menu and nav highlighting
├── assets/img/           ← favicon, organizer photos, social image
└── .nojekyll             ← tells GitHub Pages to serve the files as they are
```

## Editing content

- Every placeholder is wrapped in `<span class="tbd">…</span>` and shows with an orange dashed underline.
  Replace the text and remove the span. Search for `tbd` to find what's left.
- When everything is final, delete the `.tbd { … }` rule in `style.css`.
- **Organizer photos**: square images, ideally 800×800, in `assets/img/organizers/`. They display large
  (about 380px wide), so small images look blurry. Each card also has a "Website" link on the photo.
- **Colors**: change the variables at the top of `style.css` (`--coral`, `--teal`, and the four `--tile-*` pastels).
- **Illustrations**: `assets/img/hero.jpg` and the four `assets/img/themes/theme-*.jpg` files (1200×900, 4:3) were generated with Gemini. Replace any of them with your own artwork (keep the file names, or update the `src` in `index.html`).

## Previewing locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

## Publishing on GitHub Pages

1. Create a GitHub repository (e.g. `human-agent-chi2027`) and push the contents of this folder to it.
2. Go to repo **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` / `(root)`.
3. The site goes live at `https://<user-or-org>.github.io/<repo>/`.

## Connecting the domain human-agent.co (after buying it)

1. In the repo, **Settings → Pages → Custom domain**, enter `human-agent.co` and save. GitHub adds a `CNAME` file for you.
2. At your domain registrar, add these DNS records:
   - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` pointing to `<user-or-org>.github.io`
3. Once DNS has propagated (from a few minutes up to 24h), tick **Enforce HTTPS**.

Check GitHub's current docs before step 2, in case the IPs have changed:
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
