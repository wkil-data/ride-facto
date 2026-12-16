// Publie les entrées du calendrier (creative/social-posts/publication/calendrier.json) dont l'heure est passée.
// Lancé toutes les 5 minutes par la boucle de .github/workflows/publication.yml, ou à la main : node scripts/publication-du-jour.mjs [--essai]
// Sans état : une entrée déjà en ligne (légende retrouvée sur Instagram) n'est jamais republiée.
// Fenêtre de rattrapage : 3 heures après l'heure prévue, pour ne pas publier en pleine nuit après une panne.
// Médias : dans content/publication/medias/ (localement) ou téléchargés depuis la release GitHub du calendrier.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

try { process.loadEnvFile('.env'); } catch {}
const essai = process.argv.includes('--essai');
const cal = JSON.parse(fs.readFileSync('creative/social-posts/publication/calendrier.json', 'utf8'));
const { META_ACCESS_TOKEN: T, META_IG_ID: IG } = process.env;

// Heure de Bruxelles, sous forme « AAAA-MM-JJ HH:MM ».
const ici = (d) => new Intl.DateTimeFormat('sv-SE', { timeZone: cal.fuseau, dateStyle: 'short', timeStyle: 'short' }).format(d);
const maintenant = process.env.MAINTENANT ?? ici(new Date()); // MAINTENANT="AAAA-MM-JJ HH:MM" pour tester
const minutes = (s) => { const [d, h] = s.split(' '); return Date.parse(`${d}T${h}:00Z`) / 60000; };

const dues = cal.entrees.filter((e) => {
  const ecart = minutes(maintenant) - minutes(`${e.date} ${e.heure}`);
  return ecart >= 0 && ecart <= 180;
});
console.log(`${maintenant} (Bruxelles) : ${dues.length} publication(s) dans la fenêtre`);
if (!dues.length) process.exit(0);
if (!T || !IG) { console.log('Secrets META_ACCESS_TOKEN / META_IG_ID absents : rien publié.'); process.exit(0); }

const recents = await (await fetch(`https://graph.facebook.com/v23.0/${IG}/media?fields=caption&limit=25`, { headers: { Authorization: `Bearer ${T}` } })).json();
if (recents.error) throw new Error(recents.error.message);
const norm = (s) => (s ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
const enLigne = new Set(recents.data.map((m) => norm(m.caption)));

const dossier = 'content/publication/medias';
fs.mkdirSync(dossier, { recursive: true });
// Une entrée en échec n'empêche pas les suivantes ; 3 essais au plus par entrée et par boucle (la boucle garde os.tmpdir()).
const fichierEssais = path.join(os.tmpdir(), 'rf-publication-essais.json');
const essais = fs.existsSync(fichierEssais) ? JSON.parse(fs.readFileSync(fichierEssais, 'utf8')) : {};
let echecs = 0;
for (const e of dues) {
  const nom = `${e.date} ${e.heure} ${e.type}`;
  if (enLigne.has(norm(e.legende))) { console.log(`${nom} : déjà en ligne`); continue; }
  if ((essais[nom] ?? 0) >= 3) { console.log(`${nom} : abandonné après 3 échecs`); continue; }
  try {
  for (const m of e.medias) {
    if (!fs.existsSync(path.join(dossier, m))) execFileSync('gh', ['release', 'download', cal.release, '--pattern', m, '--dir', dossier, '--clobber'], { stdio: 'inherit' });
  }
  const leg = path.join(dossier, `${e.date}-${e.type}.txt`);
  fs.writeFileSync(leg, e.legende);
  const args = ['scripts/publier-meta.mjs', ...e.medias.map((m) => path.join(dossier, m)), leg];
  if (e.couverture) args.push(`--couverture=${e.couverture}`);
  console.log(`${nom} : ${essai ? 'ESSAI, rien publié' : 'publication'}`);
  if (!essai) execFileSync('node', args, { stdio: 'inherit' });
  } catch (err) {
    essais[nom] = (essais[nom] ?? 0) + 1;
    fs.writeFileSync(fichierEssais, JSON.stringify(essais));
    console.log(`::warning::${nom} : échec ${essais[nom]}/3 (${err.message.split('\n')[0]})`);
    echecs++;
  }
}
if (echecs) process.exitCode = 1;
