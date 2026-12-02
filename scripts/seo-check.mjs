/**
 * Contrôle qualité SEO du site construit (dist/). Échoue (code 1) si une erreur bloquante est trouvée.
 * Vérifie : title et description présents et de longueur raisonnable, un seul H1, canonical,
 * images avec alt, liens internes qui pointent vers une page existante, doublons de titres.
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '../dist');
const pages = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === 'index.html') pages.push(p);
  }
})(dist);

const urlOf = (file) => '/' + path.relative(dist, path.dirname(file)).replace(/\\/g, '/');
const known = new Set(pages.map((p) => (urlOf(p) === '/.' || urlOf(p) === '/' ? '/' : urlOf(p))));
known.add('/');
const errors = [];
const warnings = [];
const titles = new Map();

for (const file of pages) {
  const url = urlOf(file) === '/.' ? '/' : urlOf(file);
  const html = fs.readFileSync(file, 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] || '';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) errors.push(`${url} : title manquant`);
  else if (title.length > 70) warnings.push(`${url} : title long (${title.length})`);
  if (!desc) errors.push(`${url} : meta description manquante`);
  else if (desc.length < 70 || desc.length > 170) warnings.push(`${url} : description ${desc.length} caractères`);
  if (h1s !== 1) errors.push(`${url} : ${h1s} H1`);
  if (!/<link rel="canonical" href="https:\/\/ride-factory\.be/.test(html)) errors.push(`${url} : canonical absent`);
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\balt="[^"]+"/.test(img)) errors.push(`${url} : image sans alt`);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) {
    const clean = href.replace(/\/+$/, '') || '/';
    if (clean.startsWith('/api/') || /\.[a-z0-9]{2,4}$/i.test(clean)) continue;
    if (!known.has(clean)) errors.push(`${url} : lien interne cassé -> ${href}`);
  }
  if (titles.has(title)) errors.push(`${url} : title identique à ${titles.get(title)}`);
  titles.set(title, url);
}

console.log(`Contrôle SEO : ${pages.length} pages, ${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
for (const w of warnings) console.log('  avertissement :', w);
for (const e of errors) console.log('  ERREUR :', e);
process.exit(errors.length ? 1 : 0);
