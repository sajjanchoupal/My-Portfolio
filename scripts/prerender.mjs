import { readFile, writeFile, unlink } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';
import { profile } from '../src/data/portfolio.js';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const base = process.env.SITE_URL?.trim();
let site;
if (base) {
  site = new URL(base);
  if (site.protocol !== 'https:' && site.protocol !== 'http:') throw new Error('SITE_URL must be HTTP(S)');
  if (site.search || site.hash) throw new Error('SITE_URL must not contain a query or hash');
  if (!site.pathname.endsWith('/')) site.pathname += '/';
}
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  worksFor: { '@type': 'Organization', name: profile.currentCompany },
  sameAs: [profile.linkedin],
  knowsAbout: ['Java', 'Spring Boot', 'React', 'Microservices', 'REST APIs', 'Google Cloud Platform'],
  ...(site ? { url: site.href, ...(profile.portrait ? { image: new URL(profile.portrait, site).href } : {}) } : {}),
};
const metadata = [
  '<script type="application/ld+json">' + JSON.stringify(person).replaceAll('<', '\\u003c') + '</script>',
  ...(site ? [
    '<link rel="canonical" href="' + escape(site.href) + '" />',
    '<meta property="og:url" content="' + escape(site.href) + '" />',
    ...(profile.portrait ? ['<meta property="og:image" content="' + escape(new URL(profile.portrait, site).href) + '" />'] : []),
  ] : []),
].join('\n    ');

let html = await readFile('dist/index.html', 'utf8');
// Vite may remove comments, so replace the entire empty root.
const rootPattern = /<div id="root">(?:<!--app-html-->)?<\/div>/;
if (!rootPattern.test(html)) throw new Error('Missing application root in dist/index.html');
html = html.replace(rootPattern, () => '<div id="root">' + render() + '</div>');
html = html.includes('<!--seo-generated-->')
  ? html.replace('<!--seo-generated-->', () => metadata)
  : html.replace('</head>', () => metadata + '\n</head>');
await writeFile('dist/index.html', html);
if (site) {
  const sitemapUrl = new URL('sitemap.xml', site).href;
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + escape(site.href) + '</loc></url>\n</urlset>\n');
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + sitemapUrl + '\n');
  console.log('SEO configured for ' + site.href);
} else {
  await unlink('dist/sitemap.xml').catch(() => {});
  console.log('No SITE_URL supplied; canonical URL and sitemap are omitted until deployment.');
}
console.log('Pre-rendered portfolio content into dist/index.html.');
