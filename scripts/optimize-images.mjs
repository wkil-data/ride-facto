/**
 * Génère les variantes AVIF et WebP (1600 px et 800 px de large) des JPG de src/assets/images utilisés par le site
 * (ceux dont la version WebP est importée quelque part dans src/).
 * Outils : ffmpeg (encodeur libsvtav1) pour l'AVIF, cwebp pour le WebP. Lancé à la main, résultats committés :
 *   node scripts/optimize-images.mjs          # ne crée que les fichiers manquants
 *   node scripts/optimize-images.mjs --force  # régénère tout
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dir = path.resolve(import.meta.dirname, '../src/assets/images');
const force = process.argv.includes('--force');
const srcRoot = path.resolve(import.meta.dirname, '../src');
const code = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(f)) code.push(fs.readFileSync(p, 'utf8'));
  }
})(srcRoot);
const used = code.join('\n');
const jpgs = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && used.includes(f.replace(/\.jpg$/, '.webp')));

for (const jpg of jpgs) {
  const base = path.join(dir, jpg.replace(/\.jpg$/, ''));
  for (const [suffix, width] of [['', 1600], ['-800', 800]]) {
    const avif = `${base}${suffix}.avif`;
    const webp = `${base}${suffix}.webp`;
    if (force || !fs.existsSync(avif)) {
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, jpg), '-vf', `scale='min(${width},iw)':-2`,
        '-c:v', 'libsvtav1', '-crf', '38', '-preset', '6', '-pix_fmt', 'yuv420p', '-frames:v', '1', '-f', 'avif', avif]);
    }
    if (force || !fs.existsSync(webp)) {
      execFileSync('cwebp', ['-quiet', '-q', '72', '-resize', String(width), '0', path.join(dir, jpg), '-o', webp]);
    }
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`${path.basename(base)}${suffix}  avif ${kb(avif)} Ko  webp ${kb(webp)} Ko`);
  }
}
