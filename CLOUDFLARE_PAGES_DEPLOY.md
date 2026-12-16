# Rahhal – Cloudflare Pages deployment

This repository is a plain static HTML website. It does not require Node.js, a framework, a build step, or a paid domain.

## Cloudflare Pages settings

- Connect the GitHub repository: `midohafz/rahhal`
- Production branch: `main`
- Framework preset: `None` / `None`
- Build command: leave blank (or use `exit 0` if the dashboard requires a command)
- Build output directory: `.`
- Root directory: leave blank (the repository root is used by default)
- Environment variables: none

The project has been created and its current public HTTPS address is `https://rahhal-cn0.pages.dev/`. The Pages project is connected to this repository's `main` branch, so new commits should trigger a deployment automatically. The `pages.dev` suffix is listed in the Public Suffix List; this may make the site eligible to be added as an AdSense site, but it does not guarantee approval.

## After each deployment

1. Confirm `https://rahhal-cn0.pages.dev/`, `/en/index.html`, `/ru/index.html`, `/robots.txt`, and `/sitemap.xml` load.
2. The canonical, hreflang, Open Graph, robots.txt and sitemap URLs in the repository have already been updated to the current Pages hostname. The Arabic, English and Russian homepages link to the new German landing page at `/de/`; the German landing page links to the detailed English destination and itinerary guides where German translations are not yet available. Do not replace these URLs with the old GitHub Pages URLs.
3. Check representative hotel and itinerary pages in Arabic, English and Russian, and the German landing page.
4. Keep the existing GitHub Pages address and other project resources; do not delete them as part of this deployment.

The site is intentionally deployed from the repository root so that all language folders, images, icons, PDF files, and supporting pages retain their relative paths.
