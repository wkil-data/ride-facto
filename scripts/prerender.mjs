/**
 * Pré-rendu statique : génère un vrai fichier HTML par page (accueil, services, blog, articles...)
 * pour que Google, Facebook et WhatsApp lisent le contenu et les balises propres à chaque URL.
 * Lancé automatiquement par `npm run build` après le build client et le build SSR.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
const mod = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const { ROUTES, render, seo, articleFor, SITE } = mod;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const FR_MONTHS = { janvier: '01', février: '02', mars: '03', avril: '04', mai: '05', juin: '06', juillet: '07', août: '08', septembre: '09', octobre: '10', novembre: '11', décembre: '12' };
function isoDate(fr) {
  const m = /^(\d{1,2})\s+(\S+)\s+(\d{4})$/.exec(String(fr).trim().toLowerCase());
  return m && FR_MONTHS[m[2]] ? `${m[3]}-${FR_MONTHS[m[2]]}-${m[1].padStart(2, '0')}` : undefined;
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = [];

for (const route of ROUTES) {
  const meta = seo(route);
  const url = SITE.url + meta.path;
  const body = await render(route);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/<div id="root">[\s\S]*?<\/div>\s*<!--\/root-->/, `<div id="root" data-path="${meta.path}">${body}</div>`);

  const art = articleFor(route);
  const crumbs = [{ name: 'Accueil', item: SITE.url + '/' }];
  if (route !== '/') {
    if (route.startsWith('/blog')) crumbs.push({ name: 'Blog', item: SITE.url + '/blog' });
    if (art) crumbs.push({ name: art.title, item: url });
    else if (!route.startsWith('/blog')) crumbs.push({ name: meta.title.split(' | ')[0], item: url });
  }
  const ld = [];
  if (crumbs.length > 1) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    });
  }
  if (art) {
    html = html.replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />');
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: art.title,
      description: art.metaDescription,
      inLanguage: 'fr-BE',
      mainEntityOfPage: url,
      datePublished: isoDate(art.publishedDate),
      author: { '@type': 'Organization', name: 'Ride Factory', url: SITE.url + '/' },
      publisher: { '@id': SITE.url + '/#garage' },
      keywords: art.keywords.join(', '),
    });
  }
  if (ld.length) {
    html = html.replace(
      '</head>',
      ld.map((o) => `    <script type="application/ld+json">${JSON.stringify(o)}</script>\n`).join('') + '  </head>'
    );
  }

  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  sitemap.push({ loc: url, priority: route === '/' ? '1.0' : art ? '0.6' : '0.8', lastmod: (art && isoDate(art.publishedDate)) || today });
}

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemap.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
    `\n</urlset>\n`
);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pré-rendu : ${ROUTES.length} pages + sitemap.xml`);

// Page 404 (servie par .htaccess avec le bon code HTTP, non indexée).
fs.writeFileSync(
  path.join(dist, '404.html'),
  template
    .replace(/<title>[\s\S]*?<\/title>/, '<title>Page introuvable | Ride Factory</title>')
    .replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2')
);
