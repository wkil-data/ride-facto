/**
 * Sound design discret, 100 % synthétisé avec ffmpeg (aucun droit tiers) :
 * nappe grave, ticks mécaniques, souffles de transition, impact sourd sur le logo.
 * Usage : node sound.mjs   -> ajoute une piste audio à chaque MP4 de out/videos (fichiers *_son.mp4)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'videos.config.json'), 'utf8'));
const sfx = path.join(here, 'out', 'sfx');
fs.mkdirSync(sfx, { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args]);

// Briques sonores
ff(['-f', 'lavfi', '-i', 'sine=frequency=1800:duration=0.03', '-af', 'afade=t=out:st=0:d=0.03,highpass=f=900,volume=0.35', path.join(sfx, 'tick.wav')]);
ff(['-f', 'lavfi', '-i', 'anoisesrc=color=pink:duration=0.7:amplitude=0.6', '-af', 'highpass=f=500,lowpass=f=5000,afade=t=in:st=0:d=0.45,afade=t=out:st=0.45:d=0.25,volume=0.22', path.join(sfx, 'whoosh.wav')]);
ff(['-f', 'lavfi', '-i', 'sine=frequency=48:duration=1.6', '-f', 'lavfi', '-i', 'anoisesrc=color=brown:duration=0.25:amplitude=0.8',
  '-filter_complex', '[0]afade=t=out:st=0.05:d=1.5,volume=0.9[a];[1]lowpass=f=180,afade=t=out:st=0:d=0.25[b];[a][b]amix=inputs=2:normalize=0,volume=0.8', path.join(sfx, 'thump.wav')]);

function drone(seconds, file) {
  ff(['-f', 'lavfi', '-i', `sine=frequency=55:duration=${seconds}`, '-f', 'lavfi', '-i', `anoisesrc=color=brown:duration=${seconds}:amplitude=0.4`,
    '-filter_complex', `[0]volume=0.18[a];[1]lowpass=f=220,volume=0.25[b];[a][b]amix=inputs=2:normalize=0,afade=t=in:st=0:d=1,afade=t=out:st=${seconds - 1.2}:d=1.2`, file]);
}

/** Évènements sonores (secondes) par vidéo. */
function events(v) {
  const ev = [];
  if (v.composition === 'BrandReveal') {
    [0.25, 0.6, 0.95].forEach((t) => ev.push(['tick', t]));
    ev.push(['whoosh', 1.3], ['thump', 3.45], ['tick', 5.5]);
  } else if (v.composition === 'WordSequence') {
    const beat = v.props.beatFrames / cfg.fps;
    v.props.beats.forEach((_, i) => ev.push(['whoosh', Math.max(0, i * beat - 0.35)], ['tick', i * beat + 0.25]));
    ev.push(['thump', v.props.beats.length * beat]);
  } else if (v.composition === 'TechReel') {
    const beat = v.props.sceneFrames / cfg.fps;
    v.props.scenes.forEach((_, i) => {
      ev.push(['whoosh', Math.max(0, i * beat - 0.3)]);
      for (let t = 0.15; t < 1.4; t += 0.28) ev.push(['tick', i * beat + t]);
    });
    ev.push(['whoosh', v.props.scenes.length * beat - 0.3], ['thump', v.props.scenes.length * beat + 0.15]);
  } else if (v.composition === 'Precision') {
    for (let t = 0.2; t < 5; t += 0.4) ev.push(['tick', t]);
    ev.push(['whoosh', 4.6], ['thump', 7]);
  }
  return ev;
}

const only = process.argv[2];
for (const v of cfg.videos) {
  if (only && !v.id.startsWith(only)) continue;
  const wav = path.join(sfx, `${v.id}.wav`);
  const bed = path.join(sfx, `${v.id}-drone.wav`);
  drone(v.seconds, bed);
  const ev = events(v);
  const inputs = ['-i', bed, ...ev.flatMap(([n]) => ['-i', path.join(sfx, `${n}.wav`)])];
  const chains = ev.map(([, t], i) => `[${i + 1}]adelay=${Math.round(t * 1000)}:all=1[e${i}]`);
  const mix = `[0]${ev.map((_, i) => `[e${i}]`).join('')}amix=inputs=${ev.length + 1}:normalize=0,atrim=0:${v.seconds},alimiter=limit=0.8,loudnorm=I=-20:TP=-2[out]`;
  ff([...inputs, '-filter_complex', [...chains, mix].join(';'), '-map', '[out]', '-ar', '48000', wav]);
  for (const fmt of v.formats) {
    const mp4 = path.join(here, 'out', 'videos', `${v.id}_${fmt}.mp4`);
    if (!fs.existsSync(mp4)) continue;
    ff(['-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', mp4.replace('.mp4', '_son.mp4')]);
    console.log('  son ->', path.basename(mp4));
  }
}
