# Ammar Abdulhafez — Portfolio

A single-page personal developer portfolio built as a **pure static site**:
HTML, CSS and JavaScript. No frameworks, no build step, no dependencies,
nothing paid. Design direction: *"The Ledger"* — an editorial, technical
journal aesthetic.

## Files

```
index.html      the whole page (semantic HTML, all content)
styles.css      the design system (tokens at the top, sections commented)
main.js         progressive enhancement only — the page works without it
assets/
  favicon.svg         browser tab icon
  fonts/              self-hosted woff2 fonts (all OFL-licensed)
  img/                real screenshots of the two live projects (webp)
robots.txt      crawler allowances
README.md       this file
```

## Editing

- **Text content** lives in `index.html`, clearly sectioned by comments.
- **Colors / fonts / spacing** are design tokens in `styles.css` §02.
- To add a third project later: copy an `<article class="plate">` block,
  renumber the figures, and drop the screenshots into `assets/img/`.

## Running locally

Open `index.html` directly in a browser, or from a terminal:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deploying — GitHub + Cloudflare Pages (free)

1. Create a repository on GitHub (for example `portfolio`).
2. Upload every file in this folder to the repository root
   (drag-and-drop on github.com works, or use git):
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
3. In Cloudflare: Dashboard → Workers & Pages → Create → Pages →
   **Connect to Git** → select the repository.
4. Build settings: **Framework preset = None**, **Build command = empty**,
   **Output directory = /** (or `/` root — nothing to build).
5. Save and deploy. Your site goes live at
   `https://<project>.pages.dev`, and every push to `main` redeploys
   automatically.
6. Optional: add a custom domain in the Pages project settings
   (Cloudflare serves free SSL).

## Notes

- All asset paths are relative, so the site works at a domain root,
  a sub-directory, or a GitHub project page.
- Screenshots are real captures of the live projects
  (hikmalearn-ainbnehq.manus.space, dotyjj.netlify.app) —
  refresh them from the live sites whenever the projects change.
- Fonts: Schibsted Grotesk, Newsreader and JetBrains Mono
  (SIL Open Font License — free to self-host).
