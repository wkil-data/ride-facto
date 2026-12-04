/**
 * Studio Ride Factory — rendu automatique.
 *   node render.mjs videos   -> MP4 H.264 de chaque vidéo de videos.config.json, dans chaque format
 *   node render.mjs stills   -> PNG des posts/stories/carrousels "typo", bannières, couverture Facebook, pubs
 *   node render.mjs all
 *   node render.mjs lot 2026-S50 -> visuels « plan technique » d'un lot (creative/social-posts/lots/<lot>.json), en JPG dans le dossier de sortie du lot
 * Filtre optionnel : node render.mjs videos 01-brand-reveal
 */
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';

const here = import.meta.dirname;
const creative = path.resolve(here, '../..');
const outRoot = path.join(here, 'out');
const [mode = 'all', only] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'videos.config.json'), 'utf8'));
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(creative, p), 'utf8'));

console.log('Bundling…');
const serveUrl = await bundle({ entryPoint: path.join(here, 'src/index.ts') });

async function still(id, props, file) {
  if (only && !file.includes(only)) return;
  const composition = await selectComposition({ serveUrl, id, inputProps: props });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await renderStill({ serveUrl, composition, inputProps: props, output: file, imageFormat: 'png' });
  console.log('  ', path.relative(creative, file));
}

if (mode === 'videos' || mode === 'all') {
  for (const v of cfg.videos) {
    if (only && !only.split(',').some((o) => v.id.startsWith(o))) continue;
    for (const fmt of v.formats) {
      const { width, height } = cfg.formats[fmt];
      const base = await selectComposition({ serveUrl, id: v.composition, inputProps: v.props });
      const composition = { ...base, width, height, fps: cfg.fps, durationInFrames: Math.round(v.seconds * cfg.fps) };
      const file = path.join(outRoot, 'videos', `${v.id}_${fmt}.mp4`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await renderMedia({ serveUrl, composition, inputProps: v.props, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', outputLocation: file });
      console.log('  ', path.relative(creative, file));
    }
  }
}

if (mode === 'stills' || mode === 'all') {
  const posts = readJson('social-posts/posts.json');
  for (const p of posts.filter((x) => x.visuel.type === 'typo')) {
    const id = p.format === 'portrait' ? 'PostPortrait' : 'PostCarre';
    await still(id, { kicker: p.visuel.kicker, titre: p.visuel.titre, sousTitre: p.visuel.sousTitre }, path.join(outRoot, 'posts', `${p.id}_${p.date}.png`));
  }
  const stories = readJson('social-posts/stories.json');
  for (const s of stories.filter((x) => x.type !== 'photo-reelle-requise')) {
    await still('Story', { kicker: s.kicker, titre: s.titre, sousTitre: s.sousTitre }, path.join(outRoot, 'stories', `${s.id}_${s.date}.png`));
  }
  const carousels = readJson('social-posts/carousels.json');
  for (const c of carousels) {
    for (const [i, sl] of c.slides.entries()) {
      await still('PostPortrait', { kicker: c.titre, titre: sl.titre, sousTitre: sl.texte, index: i + 1, total: c.slides.length, theme: i === 0 ? 'dark' : 'light' }, path.join(outRoot, 'carousels', c.id, `${String(i + 1).padStart(2, '0')}.png`));
    }
  }
  const ads = readJson('social-posts/ads.json');
  for (const a of ads) {
    const props = { kicker: a.visuel.kicker, titre: a.visuel.titre, sousTitre: a.visuel.sousTitre };
    await still('PostCarre', props, path.join(outRoot, 'ads', `${a.id}_carre.png`));
    await still('Story', props, path.join(outRoot, 'ads', `${a.id}_story.png`));
    await still('PostPortrait', props, path.join(outRoot, 'ads', `${a.id}_feed-4x5.png`));
  }
  const optional = (f) => (fs.existsSync(path.join(creative, f)) ? readJson(f) : []);
  for (const t of optional('social-posts/factory-tips.json')) {
    await still('PostPortrait', { kicker: t.kicker, titre: t.titre, sousTitre: t.sousTitre }, path.join(outRoot, 'factory-tips', `${t.id}.png`));
  }
  for (const p2 of optional('social-posts/posts-phase2.json').filter((x) => x.visuel.type === 'typo')) {
    const id = p2.format === 'portrait' ? 'PostPortrait' : 'PostCarre';
    await still(id, { kicker: p2.visuel.kicker, titre: p2.visuel.titre, sousTitre: p2.visuel.sousTitre }, path.join(outRoot, 'posts', `${p2.id}_${p2.date}.png`));
  }
  for (const c of optional('social-posts/carousels-phase2.json')) {
    for (const [i, sl] of c.slides.entries()) {
      await still('PostPortrait', { kicker: c.titre, titre: sl.titre, sousTitre: sl.texte, index: i + 1, total: c.slides.length, theme: i === 0 ? 'dark' : 'light' }, path.join(outRoot, 'carousels', c.id, `${String(i + 1).padStart(2, '0')}.png`));
    }
  }
  const banners = [
    { kicker: 'Garage moto · Mons', titre: 'Toutes motos. ADN tout-terrain.', sousTitre: 'Entretien, réparation, préparation.' },
    { kicker: 'Atelier', titre: 'Tu roules. On s’occupe du reste.', sousTitre: '' },
    { kicker: 'Entretien', titre: 'Moins de pannes. Plus de kilomètres.', sousTitre: '' },
    { kicker: 'Trail · Adventure', titre: 'Prête pour l’inconnu.', sousTitre: 'Préparation avant voyage.' },
    { kicker: 'Précision', titre: 'Chaque détail compte.', sousTitre: '' },
  ];
  for (const [i, b] of banners.entries()) await still('Banniere', b, path.join(outRoot, 'banners', `banniere-${i + 1}.png`));
  await still('CouvertureFacebook', { kicker: 'Garage moto multimarque', titre: 'Built to ride.', sousTitre: 'Enduro · Motocross · Trail · Adventure · Route' }, path.join(outRoot, 'facebook', 'couverture.png'));
  await still('AvantApres', { titre: 'Back to life.' }, path.join(outRoot, 'templates', 'avant-apres.png'));
}
if (mode === 'lot') {
  const lot = readJson(`social-posts/lots/${only}.json`);
  const { execFileSync } = await import('node:child_process');
  for (const v of lot.visuels) {
    const out = path.resolve(creative, '..', lot.sortie, v.fichier);
    const png = path.join(outRoot, 'lots', lot.lot, v.fichier.replace(/\.jpg$/, '.png'));
    const composition = await selectComposition({ serveUrl, id: v.composition, inputProps: v.props });
    fs.mkdirSync(path.dirname(png), { recursive: true });
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await renderStill({ serveUrl, composition, inputProps: v.props, output: png, imageFormat: 'png' });
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', png, '-q:v', '2', out]);
    console.log('  ', path.relative(path.resolve(creative, '..'), out));
  }
}
console.log('Terminé.');
