# Verification report

## Build and content checks
- Dependency installation: passed using Node.js 24.24.0 and npm 11.21.3 in the build environment.
- Automated content tests: 2 passed.
- Production Vite build and server-render build: passed.
- JavaScript: 249.60 kB uncompressed, 76.93 kB gzip; CSS: 16.80 kB uncompressed, 4.74 kB gzip (measured build).
- Domain-neutral build: no invented canonical URL or sitemap.
- SEO build with temporary test URL: generated canonical, Person JSON-LD, robots.txt and a valid sitemap. The test URL is not part of the deliverable.
- Public resume: 2-page PDF, rendered and visually reviewed; phone omitted.

## Browser smoke test
Chromium headless using Playwright, serving the production build under a repository-style subpath.
- Desktop and mobile layout checked visually, with no horizontal overflow at widths 1440, 1024, 768, 390 and 320 pixels.
- Project contribution details open and close.
- Mobile navigation opens, anchors navigate, and menu closes.
- Resume download works with the expected filename.
- Pre-rendered page remains readable with JavaScript disabled.
- Sitemap and robots.txt serve successfully in the SEO-configured test build.
- No page errors, console errors or failed network responses in the test.
- Reviewed desktop and mobile screenshots.

## Not verified
- Real GitHub Pages workflow execution, DNS, HTTPS, domain ownership, or search engine indexing: no repository or domain was provided for Sajjan.
- LinkedIn destination or delivery through an external mail client: link syntax checked only.
- Lighthouse scores and full accessibility audit: not measured.
- Mobile browser hardware and cross-browser testing outside Chromium: not performed.
- Employer client project names and public CV content should be approved by Sajjan before public deployment.

The included workflow builds and publishes on pushes to main after GitHub Pages is enabled. The source package does not include node_modules, .ssr or dist.
