# kedarbista251-eng.github.io

Personal portfolio of **Kedar Bista**: B.Tech CSE student at NIT Rourkela, full-stack and AI developer, and competitive programmer.

**Live:** https://kedarbista251-eng.github.io

A minimal dark-mode single-page site written in plain HTML, CSS and JavaScript. It has no framework and no build step.

## Structure

```
index.html   # all content and sections
styles.css   # design tokens + styles
script.js    # nav, scroll reveal, project filter, contact form
favicon.svg
```

## Editing

- **Contact email:** in `index.html`, find `id="email-btn"` and change `data-email="hello@example.com"` to your public email. Both the email button and the contact form (which opens the visitor's mail client) start working once you do.
- **Projects:** each project is an `<article class="project" data-cats="...">`. The filter categories are `fullstack`, `ai`, `automation` and `education`. You can list more than one, separated by spaces.
- **Status card:** edit the progress values (`--p:40%`) in the "Currently building" card.

## Run locally

```bash
python3 -m http.server 8080
```

## Deploy

- **GitHub Pages:** this repo is named `<user>.github.io`, so Pages serves it from the `main` branch root (Settings → Pages → Deploy from branch → `main` / `root`).
- **Vercel:** import the repo and pick the **Other** framework preset. Leave the build command empty and set the output directory to `./`.
