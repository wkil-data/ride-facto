/**
 * Production des réels « série piston » : voix off, calage de l'image sur la voix, bruitages, rendu, mixage.
 *
 *   node reels.mjs              -> les 10 réels
 *   node reels.mjs 13,14        -> seulement les réels dont l'id commence par 13 ou 14
 *   node reels.mjs 13 --audio   -> voix + sons seulement (pas de rendu vidéo)
 *
 * Entrée : creative/social-posts/reels/serie-piston.json
 * Sorties : creative/social-posts/reels/timelines/<id>.json (calage image/voix)
 *           content/a-valider/reels-motion-design/serie-piston/<id>.mp4
 * Voix : ElevenLabs (../voix/elevenlabs.mjs, clé dans .env) ou Piper (libre, local, ../voix/dire.py), selon serie.voix.moteur. Bruitages synthétisés ici (aucun fichier son externe).
 */
import path from 'node:path';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { angles, etatA, etatsCumules } from './src/reelEtat.ts';

const ici = import.meta.dirname;
const racine = path.resolve(ici, '../../..');
const dossierVoix = path.resolve(ici, '../voix');
const args = process.argv.slice(2);
// --serie=<nom> : creative/social-posts/reels/serie-<nom>.json (par défaut : piston)
const nomSerie = (args.find((a) => a.startsWith('--serie=')) ?? '--serie=piston').slice(8);
const serie = JSON.parse(fs.readFileSync(path.join(racine, `creative/social-posts/reels/serie-${nomSerie}.json`), 'utf8'));
const filtre = args.find((a) => !a.startsWith('--'));
const audioSeul = args.includes('--audio');
const FPS = 30, SR = 48000;

const sortieDir = path.join(racine, serie.sortie);
const timelinesDir = path.join(racine, 'creative/social-posts/reels/timelines');
fs.mkdirSync(sortieDir, { recursive: true });
fs.mkdirSync(timelinesDir, { recursive: true });

const run = (cmd, argv, opts = {}) => {
  const r = spawnSync(cmd, argv, { encoding: opts.encoding ?? 'utf8', maxBuffer: 1 << 30, ...opts });
  if (r.status !== 0) throw new Error(`${cmd} a échoué : ${r.stderr?.toString().slice(-800)}`);
  return r.stdout;
};

// ---------- Voix ----------
async function voixLignes(id, textes) {
  const dir = path.join(dossierVoix, 'sortie', id);
  fs.mkdirSync(dir, { recursive: true });
  if (serie.voix.moteur === 'elevenlabs') {
    const { direLignes, direPrise } = await import('../voix/elevenlabs.mjs');
    const lignes = textes.map((texte, i) => ({ fichier: path.join(dir, `${String(i).padStart(2, '0')}.wav`), texte }));
    return (serie.voix.prise === 'continue' ? direPrise : direLignes)(lignes, { voix: serie.voix.voix, modele: serie.voix.modele, reglages: serie.voix.reglages });
  }
  const req = {
    modele: path.join(dossierVoix, 'modeles', `${serie.voix.modele}.onnx`),
    vitesse: serie.voix.vitesse,
    lignes: textes.map((texte, i) => ({ fichier: path.join(dir, `${String(i).padStart(2, '0')}.wav`), texte })),
  };
  const out = run(path.join(dossierVoix, '.venv-piper/bin/python'), [path.join(dossierVoix, 'dire.py')], { input: JSON.stringify(req) });
  return JSON.parse(out);
}

/** Lit un fichier audio en mono 48 kHz flottant (via ffmpeg). */
function lire(fichier) {
  const buf = run('ffmpeg', ['-v', 'error', '-i', fichier, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { encoding: 'buffer' });
  return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
}

function ecrireWav(fichier, data) {
  const n = data.length, b = Buffer.alloc(44 + n * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) b.writeFloatLE(data[i], 44 + i * 4);
  fs.writeFileSync(fichier, b);
}

// ---------- Bruitages (synthèse) ----------
let graine = 12345;
const bruit = () => ((graine = (graine * 1103515245 + 12345) & 0x7fffffff) / 0x3fffffff) - 1;

/** Filtre passe-bande simple (biquad RBJ). */
function passeBande(x, fc, q = 1) {
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const f = typeof fc === 'function' ? fc(i / x.length) : fc;
    const w = (2 * Math.PI * f) / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al;
    const b0 = al / a0, b2 = -al / a0, a1 = (-2 * Math.cos(w)) / a0, a2 = (1 - al) / a0;
    const v = b0 * x[i] + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}

function son(type, force = 1) {
  const s = (sec) => Math.round(sec * SR);
  switch (type) {
    case 'explosion': { // temps moteur : coup sourd, petite étincelle
      const n = s(0.22), x = new Float32Array(n);
      const br = passeBande(Float32Array.from({ length: n }, bruit), 180, 0.7);
      for (let i = 0; i < n; i++) {
        const t = i / SR, f = 62 - 20 * Math.min(1, t / 0.12);
        x[i] = 0.75 * Math.sin(2 * Math.PI * f * t) * Math.exp(-t / 0.055) + 0.9 * br[i] * Math.exp(-t / 0.03) + (t < 0.004 ? 0.25 * bruit() : 0);
      }
      return x.map((v) => v * force);
    }
    case 'compression': { // moteur entraîné au démarreur : souffle régulier
      const n = s(0.2), br = passeBande(Float32Array.from({ length: n }, bruit), 420, 0.8);
      return br.map((v, i) => 0.9 * v * Math.sin((Math.PI * i) / n) ** 2 * force);
    }
    case 'whoosh': {
      const n = s(0.6), br = passeBande(Float32Array.from({ length: n }, bruit), (p) => 300 + 2600 * Math.sin(Math.PI * p) ** 1.5, 1.2);
      return br.map((v, i) => 0.9 * v * Math.sin((Math.PI * i) / n) ** 2 * force);
    }
    case 'glisse': {
      const n = s(0.7), br = passeBande(Float32Array.from({ length: n }, bruit), 900, 2.5);
      return br.map((v, i) => { const t = i / SR; return (0.8 * v + 0.05 * Math.sin(2 * Math.PI * 190 * t)) * Math.sin((Math.PI * i) / n) * force; });
    }
    case 'clic': {
      const n = s(0.05);
      return Float32Array.from({ length: n }, (_, i) => { const t = i / SR; return (0.5 * Math.sin(2 * Math.PI * 3200 * t) + 0.35 * bruit()) * Math.exp(-t / 0.006) * force; });
    }
    case 'tic': {
      const n = s(0.06);
      return Float32Array.from({ length: n }, (_, i) => { const t = i / SR; return 0.45 * Math.sin(2 * Math.PI * 1500 * t) * Math.exp(-t / 0.012) * force; });
    }
    case 'tink': {
      const n = s(0.5);
      return Float32Array.from({ length: n }, (_, i) => {
        const t = i / SR;
        return (0.3 * Math.sin(2 * Math.PI * 2150 * t) + 0.2 * Math.sin(2 * Math.PI * 3390 * t) + 0.12 * Math.sin(2 * Math.PI * 5230 * t)) * Math.exp(-t / 0.12) * force;
      });
    }
    case 'blocage': {
      const n = s(0.9), br = passeBande(Float32Array.from({ length: n }, bruit), (p) => 700 + 500 * p, 3);
      const thud = son('explosion', 1.3);
      const x = br.map((v, i) => { const p = i / n; return 1.4 * v * Math.min(1, p * 4) * (p < 0.62 ? 1 : Math.exp(-(p - 0.62) * 30)) * (0.7 + 0.3 * Math.sin(i / 90)) * force; });
      const o = s(0.55);
      for (let i = 0; i < thud.length && o + i < n; i++) x[o + i] += thud[i];
      return x;
    }
    case 'logo': {
      const n = s(1.6);
      return Float32Array.from({ length: n }, (_, i) => {
        const t = i / SR;
        return (0.55 * Math.sin(2 * Math.PI * 52 * t) * Math.exp(-t / 0.3) + 0.06 * (Math.sin(2 * Math.PI * 1175 * t) + Math.sin(2 * Math.PI * 1760 * t) * 0.7) * Math.exp(-t / 0.6) * Math.min(1, t / 0.02)) * force;
      });
    }
    default: return new Float32Array(0);
  }
}

function poser(piste, x, debutSec, gain = 1) {
  const o = Math.round(debutSec * SR);
  for (let i = 0; i < x.length && o + i < piste.length; i++) if (o + i >= 0) piste[o + i] += x[i] * gain;
}

// ---------- Une bobine ----------
async function produire(reel, serveUrl) {
  const textes = [...reel.lignes.map((l) => l.texte), serie.outro.voix];
  const voix = await voixLignes(reel.id, textes);

  // Calage : la voix s'enchaîne, l'image change un peu avant chaque phrase.
  let t = 0.45;
  const lignes = [];
  voix.slice(0, -1).forEach((v, k) => {
    const vd = Math.round(t * FPS), vf = vd + Math.round(v.duree * FPS);
    lignes.push({ ...reel.lignes[k], debut: k === 0 ? 0 : Math.max(0, vd - 5), fin: 0, voixDebut: vd, voixFin: vf, voixSec: t });
    // pause naturelle de la prise continue (sinon 0,34 s), et assez de temps pour l'image sur les phrases très courtes
    t += Math.max(v.duree + (v.pause ?? 0.34), 1.9);
  });
  if (voix[0].pause === undefined) t += 0.25;
  const vo = voix[voix.length - 1];
  const outroVoix = Math.round(t * FPS);
  const outro = { debut: outroVoix - 10, voixDebut: outroVoix, voixFin: outroVoix + Math.round(vo.duree * FPS), titre: serie.outro.titre, texte: serie.outro.texte, voixSec: t };
  lignes.forEach((l, k) => (l.fin = k < lignes.length - 1 ? lignes[k + 1].debut : outro.debut));
  const duree = outro.voixFin + Math.round(1.7 * FPS);
  const tl = { id: reel.id, numero: reel.numero, titre: reel.titre, serie: serie.etiquette ?? 'Piston', total: serie.reels.length, fps: FPS, duree, rendu: reel.rendu ?? serie.rendu ?? '2d', scene: serie.scene, depart: reel.depart, lignes: lignes.map(({ voixSec, ...l }) => l), outro: (({ voixSec, ...o }) => o)(outro) };
  fs.writeFileSync(path.join(timelinesDir, `${reel.id}.json`), JSON.stringify(tl, null, 2) + '\n');

  // Pistes audio
  const N = Math.round((duree / FPS) * SR) + SR;
  const pisteVoix = new Float32Array(N), pisteSons = new Float32Array(N);
  voix.forEach((v, k) => poser(pisteVoix, lire(v.fichier), k < lignes.length ? lignes[k].voixSec : outro.voixSec, 1));

  // Bruitages calés sur l'image : explosions (ou compressions au démarreur), sons des phrases, carte de fin.
  const cumul = etatsCumules(tl), th = angles(tl, cumul);
  let dernier = -1;
  for (let f = 1; f <= duree && f < outro.debut + 10; f++) {
    const c0 = Math.floor((th[f - 1] - 360) / 720), c1 = Math.floor((th[f] - 360) / 720);
    if (c1 > c0 && f - dernier > 2) {
      const e = etatA(tl, cumul, f).etat;
      if (e.regime > 0.3) {
        const vite = Math.min(1, e.regime / 8);
        if (e.gaz > 0.3) poser(pisteSons, son('explosion', 0.55 - 0.2 * vite), f / FPS, 0.5);
        else poser(pisteSons, son('compression', 0.5), f / FPS, 0.4);
        dernier = f;
      }
    }
  }
  tl.lignes.forEach((l) => (l.sons ?? []).forEach((sn) => poser(pisteSons, son(sn.type), (l.debut + sn.a * (l.fin - l.debut)) / FPS, 0.55)));
  poser(pisteSons, son('whoosh', 0.6), (outro.debut - 4) / FPS, 0.45);
  poser(pisteSons, son('logo'), (outro.debut + 6) / FPS, 0.6);

  // Nappe très discrète, baissée sous la voix
  const env = new Float32Array(N);
  let suivi = 0;
  for (let i = 0; i < N; i++) {
    suivi = Math.max(Math.abs(pisteVoix[i]), suivi * 0.9997);
    env[i] = suivi;
  }
  for (let i = 0; i < N; i++) {
    const t2 = i / SR, fin = N / SR;
    const fondu = Math.min(1, t2 / 1.2, Math.max(0, (fin - 0.6 - t2) / 1.5));
    const nappe = (Math.sin(2 * Math.PI * 98 * t2) + 0.7 * Math.sin(2 * Math.PI * 147 * t2 + 1) + 0.45 * Math.sin(2 * Math.PI * 196.5 * t2 + 2) + 0.25 * Math.sin(2 * Math.PI * 294 * t2)) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 0.18 * t2));
    const baisse = 1 - 0.55 * Math.min(1, env[i] * 4);
    pisteSons[i] += 0.012 * nappe * fondu * baisse;
  }

  const tmp = path.join(dossierVoix, 'sortie', reel.id);
  ecrireWav(path.join(tmp, 'voix.wav'), pisteVoix);
  ecrireWav(path.join(tmp, 'sons.wav'), pisteSons);
  const mix = path.join(tmp, 'mix.wav');
  run('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'voix.wav'), '-i', path.join(tmp, 'sons.wav'), '-filter_complex',
    '[0]highpass=f=75,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=2[v];' +
    '[1]volume=0.9[s];[v][s]amix=inputs=2:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=9[m]',
    '-map', '[m]', '-ar', String(SR), mix]);

  if (audioSeul) { console.log('  audio', reel.id, (duree / FPS).toFixed(1), 's'); return; }

  const muet = path.join(tmp, 'video.mp4');
  const composition = await selectComposition({ serveUrl, id: 'ReelPiston', inputProps: { tl }, chromiumOptions: { gl: 'angle' } });
  await renderMedia({ serveUrl, composition, inputProps: { tl }, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', outputLocation: muet, muted: true, chromiumOptions: { gl: 'angle' }, concurrency: tl.rendu === '3d' ? 4 : null });
  const final = path.join(sortieDir, `${reel.id}.mp4`);
  run('ffmpeg', ['-v', 'error', '-y', '-i', muet, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', final]);
  console.log('  ', path.relative(racine, final), (duree / FPS).toFixed(1), 's');
}

const reels = serie.reels.filter((r) => !filtre || filtre.split(',').some((o) => r.id.startsWith(o)));
const serveUrl = audioSeul ? null : await bundle({ entryPoint: path.join(ici, 'src/index.ts') });
for (const r of reels) await produire(r, serveUrl);
console.log('Terminé.');
