/**
 * Pré-rendu statique : génère un vrai fichier HTML par page (accueil, services, blog, articles...)
 * pour que Google, Facebook et WhatsApp lisent le contenu et les balises propres à chaque URL.
 * Lancé automatiquement par `npm run build` après le build client et le build SSR.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import crypto from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
const mod = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const { ROUTES, render, seo, articleFor, SITE, REDIRECTS } = mod;

// Préchargement des polices latines du texte et des titres : évite le décalage de mise en page au chargement.
const fontPreloads = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(dm-sans|plus-jakarta-sans)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />\n`)
  .join('');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace('</head>', fontPreloads + '  </head>');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const FR_MONTHS = { janvier: '01', février: '02', mars: '03', avril: '04', mai: '05', juin: '06', juillet: '07', août: '08', septembre: '09', octobre: '10', novembre: '11', décembre: '12' };
function isoDate(fr) {
  const m = /^(\d{1,2})\s+(\S+)\s+(\d{4})$/.exec(String(fr).trim().toLowerCase());
  return m && FR_MONTHS[m[2]] ? `${m[3]}-${FR_MONTHS[m[2]]}-${m[1].padStart(2, '0')}` : undefined;
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = [];

// lastmod réel : empreinte du contenu rendu de chaque page. Si le contenu change, la date passe à aujourd'hui.
// Le fichier est mis à jour à chaque build local : le committer avec la modification de contenu.
const lastmodFile = path.join(root, 'src/data/lastmod.json');
const lastmod = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, 'utf8')) : {};
const contentHash = (html) =>
  crypto
    .createHash('sha256')
    .update(((html.match(/<main[\s\S]*<\/main>/) || [html])[0]).replace(/\s+/g, ' '))
    .digest('hex')
    .slice(0, 16);

for (const route of ROUTES) {
  const meta = seo(route);
  const url = SITE.url + meta.path;
  const body = await render(route);
  const hash = contentHash(body);
  if (!lastmod[route] || lastmod[route].hash !== hash) {
    // Première mesure d'un article : sa date de publication, ou le 2026-12-03 (réécriture de tous les articles) si plus récente.
    const pub = articleFor(route)?.isoDate;
    const seed = pub ? (pub > '2026-12-03' ? pub : '2026-12-03') : today;
    lastmod[route] = { hash, date: lastmod[route] ? today : seed };
  }
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*(")/g, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/<div id="root">[\s\S]*?<\/div>\s*<!--\/root-->/, `<div id="root" data-path="${meta.path}">${body}</div>`);

  const art = articleFor(route);
  const ld = [...(meta.jsonLd || [])];
  if (meta.breadcrumb && meta.breadcrumb.length) {
    const crumbs = [{ name: 'Accueil', path: '/' }, ...meta.breadcrumb];
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE.url + c.path })),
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
      datePublished: art.isoDate,
      dateModified: lastmod[route].date,
      image: SITE.url + '/og-image.jpg',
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
  const legal = /^\/(mentions-legales|confidentialite|conditions-generales)$/.test(route);
  if (!meta.noindex) {
    sitemap.push({ loc: url, priority: route === '/' ? '1.0' : legal ? '0.2' : art ? '0.6' : '0.8', lastmod: lastmod[route].date });
  }
}

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemap.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
    `\n</urlset>\n`
);
for (const k of Object.keys(lastmod)) if (!ROUTES.includes(k)) delete lastmod[k];
fs.writeFileSync(lastmodFile, JSON.stringify(Object.fromEntries(Object.entries(lastmod).sort()), null, 2) + '\n');

// Redirections 301 des anciennes URL (avant les réécritures de pré-rendu).
{
  const htFile = path.join(dist, '.htaccess');
  const rules = Object.entries(REDIRECTS)
    .map(([from, to]) => `  RewriteRule ^${from.slice(1).replace(/[.]/g, '\\.')}/?$ ${to} [R=301,L]`)
    .join('\n');
  const ht = fs.readFileSync(htFile, 'utf8');
  if (!ht.includes('# @REDIRECTS@')) throw new Error('.htaccess : marqueur @REDIRECTS@ absent');
  fs.writeFileSync(htFile, ht.replace('  # @REDIRECTS@', rules));
  for (const from of Object.keys(REDIRECTS)) fs.rmSync(path.join(dist, from.slice(1)), { recursive: true, force: true });
}
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pré-rendu : ${ROUTES.length} pages + sitemap.xml`);

// Page 404 (servie par .htaccess avec le bon code HTTP, non indexée).
{
  const body404 = await render('/__introuvable__');
  fs.writeFileSync(
    path.join(dist, '404.html'),
    template
      .replace(/<title>[\s\S]*?<\/title>/, '<title>Page introuvable | Ride Factory</title>')
      .replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2')
      .replace(/<div id="root">[\s\S]*?<\/div>\s*<!--\/root-->/, `<div id="root" data-path="/__introuvable__">${body404}</div>`)
  );
}
