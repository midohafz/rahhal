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

Cloudflare Pages will provide a free `*.pages.dev` HTTPS address after the first successful deployment. A suggested project name is `rahhal-egypt`, if available. The `pages.dev` suffix is listed in the Public Suffix List; Google's AdSense site rules allow subdomains on platform suffixes in that list, unlike arbitrary subdomains. This makes `rahhal-egypt.pages.dev` a much better fit for a separate AdSense site entry than the current GitHub Pages project path, but it does not guarantee AdSense approval.

## After the first deployment

1. Confirm the new HTTPS address opens the Arabic home page and that `/en/index.html`, `/ru/index.html`, and the sitemap load.
2. Update canonical URLs, hreflang URLs, Open Graph URLs, robots.txt, and sitemap.xml to the new Pages hostname. Do this only after the final hostname is known.
3. Add the new hostname as a separate site in AdSense and complete Google's ownership verification there.
4. Do not remove the existing GitHub Pages address until the new site has been checked.

The site is intentionally deployed from the repository root so that all language folders, images, icons, PDF files, and supporting pages retain their relative paths.
