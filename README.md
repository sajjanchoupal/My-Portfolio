# Sajjan Choupal | Modern Technology Dark Portfolio

A standalone, responsive Java full-stack engineer portfolio built with React, Vite, CSS and Lucide icons. It is a static site: no backend, account, database or API key is required. Content was drawn from the supplied resume.

## Quick start

Use Node.js 22 LTS or newer and npm from the directory containing package.json.

```bash
npm ci
npm run dev
```

Open the Vite URL (usually http://localhost:5173/). In GitHub Codespaces, open the forwarded port 5173.

```bash
npm test
npm run build
npm run preview
```

The build creates `dist/` with static, pre-rendered HTML and client-side React hydration. The additional `.ssr/` build is intermediate and must not be published. The default local build intentionally omits a canonical URL and sitemap because no production domain was supplied.

## Project structure

```text
.github/workflows/deploy.yml  # GitHub Pages build and deploy
public/
  favicon.png
  resume.pdf                  # Sanitized public CV, generated from resume details
  robots.txt
  .nojekyll
src/
  components/
    Layout.jsx                # Header, section and shared components
    Hero.jsx                  # Hero and technology illustration
    Projects.jsx              # Expandable project case studies
    Sections.jsx              # About, experience, skills, education, contact
  data/portfolio.js           # All professional content and links
  styles/global.css          # Theme, layout, responsive design, motion
  App.jsx
  main.jsx
  entry-server.jsx
scripts/
  prerender.mjs               # SEO and static HTML generation
  content.test.mjs           # Basic automated content validation
  generate_resume.py         # Optional public CV regeneration helper
index.html
vite.config.js
package.json
package-lock.json
```

## Customize

- Edit `src/data/portfolio.js` for content, contact details, experience, projects, certifications and skills.
- To add an approved portrait, put a web-optimized `portrait.webp` in `public/`, then set `profile.portrait` to `'portrait.webp'`. Until then the visual displays initials SC, not a generated person's face.
- Theme colours and sizing are in `src/styles/global.css`.
- The downloadable PDF was created from resume information without the phone number or neighborhood address. It contains the provided email and LinkedIn URL. Sajjan should review it and all case studies before publishing. Replace it with his approved PDF using filename `public/resume.pdf` if desired.
- No GitHub profile URL was provided, so no invented link is included.
- Review permission to name professional client projects before public deployment. Illustrations are abstract, not original client screenshots or architecture diagrams.

## Deploy to GitHub Pages (repository root)

1. Create a repository on Sajjan's GitHub account (or a repository authorized to host his portfolio).
2. Extract this ZIP and put its contents, including hidden `.github` files, directly at the repository root. Do not put the whole project inside an extra directory.
3. Go to repository **Settings → Pages → Build and deployment** and select **GitHub Actions**. Public repositories can use GitHub Pages on GitHub Free; private repository eligibility differs.
4. In a Codespace or local terminal:

```bash
npm ci
npm test
npm run build
git status
git add .
git commit -m "Build Sajjan Choupal portfolio"
git push origin main
```

For a new local folder with no Git repository yet, initialize Git and add your actual repository URL first:

```bash
git init -b main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Only use the initialization commands for a new local repository. Do not overwrite a pre-existing Git remote. If the remote contains commits, clone it first or integrate its changes.

5. Open the repository's **Actions** tab and wait for the workflow named **Deploy portfolio to GitHub Pages** to succeed. You can also run it manually if necessary.
6. Open the exact deployed URL shown in Settings → Pages. With a normal GitHub project repository it usually looks like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

The workflow runs at the repository root. If you intentionally keep the app in a subfolder, update `defaults.run.working-directory`, `cache-dependency-path`, and the upload artifact path in the workflow. Keep `.github/workflows/deploy.yml` in the Git repository root.

## Custom domain (when decided)

The app uses relative asset URLs, so it works at a GitHub project path or a custom root domain.

1. Add the chosen domain to your registrar/DNS provider. Verify ownership in GitHub account Pages settings.
2. In GitHub Pages repository settings, add the custom domain.
3. In Cloudflare DNS, use the GitHub Pages documented root A records and a www CNAME to the actual GitHub account hostname. Alternatively, use apex CNAME flattening if supported. Choose one method, not both. Keep records DNS-only while configuring HTTPS.
4. Wait for DNS validation and enable **Enforce HTTPS** once available.
5. Re-run the workflow after adding or changing the domain to rebuild absolute SEO URLs.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## SEO

The build pre-renders the visible content for users and crawlers without JavaScript, then hydrates the page to activate interactions. It includes descriptive metadata and Person JSON-LD. The workflow automatically passes the GitHub Pages base URL as `SITE_URL`, creating a valid sitemap, canonical URL and matching Open Graph URL.

For a manual production build, supply the confirmed URL:

```bash
SITE_URL=https://YOUR-REAL-URL/ npm run build
```

PowerShell:
```powershell
$env:SITE_URL = "https://YOUR-REAL-URL/"
npm run build
```

Do not build with a made-up production domain. When a real domain is configured, verify `/sitemap.xml` (or under the project path), submit it in Google Search Console, request indexing for the homepage, and add the link to the individual's LinkedIn profile. Search engine indexing and ranking are not guaranteed.

## Accessibility and privacy

Native buttons and links, semantic sections, visible keyboard focus, reduced-motion support, expandable native details and a mobile navigation menu. No trackers or form submissions are included. Email opens the user's email client. No phone number, external font downloads, fictitious metrics or confidential source code are included.
