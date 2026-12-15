/**
 * Voix off ElevenLabs (service payant, abonnement Starter : usage commercial autorisé).
 *
 * La clé se met dans le .env à la racine du dépôt : ELEVENLABS_API_KEY=...
 * (le .env est ignoré par git ; voir .env.example).
 *
 * Chaque phrase est générée séparément, avec la phrase d'avant et d'après comme contexte
 * (previous_text / next_text) pour garder une intonation continue d'une phrase à l'autre.
 * Les phrases déjà générées sont gardées en cache (voix/cache-elevenlabs/) :
 * relancer un rendu ne consomme aucun crédit tant que le texte, la voix et les réglages ne changent pas.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ici = import.meta.dirname;
const racine = path.resolve(ici, '../../..');
const cacheDir = path.join(ici, 'cache-elevenlabs');
const API = 'https://api.elevenlabs.io';

export function cle() {
  try { process.loadEnvFile(path.join(racine, '.env')); } catch { /* pas de .env */ }
  const k = process.env.ELEVENLABS_API_KEY?.trim();
  if (!k) throw new Error('ELEVENLABS_API_KEY manquante : la coller dans le fichier .env à la racine du dépôt.');
  return k;
}

export async function api(chemin, { methode = 'GET', corps, binaire = false } = {}) {
  const r = await fetch(API + chemin, {
    method: methode,
    headers: { 'xi-api-key': cle(), ...(corps ? { 'content-type': 'application/json' } : {}) },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  if (!r.ok) {
    const e = new Error(`ElevenLabs ${r.status} sur ${chemin.split('?')[0]} : ${(await r.text()).slice(0, 400)}`);
    e.status = r.status;
    throw e;
  }
  return binaire ? Buffer.from(await r.arrayBuffer()) : r.json();
}

const duree = (f) => Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout);

/** Retire le silence au début et à la fin, convertit en WAV mono 48 kHz. */
function nettoyer(mp3, wav) {
  const coupe = 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03';
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', `${coupe},areverse,${coupe},areverse`, '-ac', '1', '-ar', '48000', wav]);
  if (r.status !== 0) throw new Error(`ffmpeg : ${r.stderr}`);
}

/**
 * Génère une phrase. Renvoie le chemin du MP3 (en cache).
 * @param {{texte:string, voix:string, modele?:string, reglages?:object, avant?:string, apres?:string}} p
 */
export async function phrase({ texte, voix, modele = 'eleven_multilingual_v2', reglages = {}, avant, apres }) {
  const corps = {
    text: texte,
    model_id: modele,
    voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1, ...reglages },
    ...(avant ? { previous_text: avant } : {}),
    ...(apres ? { next_text: apres } : {}),
  };
  const empreinte = crypto.createHash('sha1').update(JSON.stringify([voix, corps])).digest('hex').slice(0, 16);
  fs.mkdirSync(cacheDir, { recursive: true });
  const mp3 = path.join(cacheDir, `${empreinte}.mp3`);
  if (!fs.existsSync(mp3)) {
    const audio = await api(`/v1/text-to-speech/${voix}?output_format=mp3_44100_128`, { methode: 'POST', corps, binaire: true });
    fs.writeFileSync(mp3, audio);
  }
  return mp3;
}

/**
 * Même interface que dire.py : [{fichier, texte}] -> [{fichier, duree}].
 * Les phrases voisines servent de contexte d'intonation.
 */
export async function direLignes(lignes, { voix, modele, reglages }) {
  const sortie = [];
  for (let i = 0; i < lignes.length; i++) {
    const { fichier, texte } = lignes[i];
    const mp3 = await phrase({ texte, voix, modele, reglages, avant: lignes[i - 1]?.texte, apres: lignes[i + 1]?.texte });
    nettoyer(mp3, fichier);
    sortie.push({ fichier, duree: duree(fichier) });
  }
  return sortie;
}

/**
 * Prise continue : tout le texte du réel en UNE requête (intonation et énergie suivies d'un bout à l'autre),
 * avec l'horodatage de chaque caractère. La prise est ensuite découpée phrase par phrase, et les pauses
 * naturelles entre les phrases sont conservées (champ pause), pour caler l'image dessus.
 * @returns [{fichier, duree, pause}]
 */
export async function direPrise(lignes, { voix, modele = 'eleven_multilingual_v2', reglages = {} }) {
  const texte = lignes.map((l) => l.texte.trim()).join(' ');
  const corps = {
    text: texte,
    model_id: modele,
    voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1, ...reglages },
  };
  const empreinte = crypto.createHash('sha1').update(JSON.stringify(['prise', voix, corps])).digest('hex').slice(0, 16);
  fs.mkdirSync(cacheDir, { recursive: true });
  const json = path.join(cacheDir, `${empreinte}.json`);
  const mp3 = path.join(cacheDir, `${empreinte}.mp3`);
  if (!fs.existsSync(json)) {
    const r = await api(`/v1/text-to-speech/${voix}/with-timestamps?output_format=mp3_44100_128`, { methode: 'POST', corps });
    fs.writeFileSync(mp3, Buffer.from(r.audio_base64, 'base64'));
    fs.writeFileSync(json, JSON.stringify(r.alignment));
  }
  const al = JSON.parse(fs.readFileSync(json, 'utf8'));
  // Bornes de chaque phrase dans la prise
  const bornes = [];
  let pos = 0;
  for (const l of lignes) {
    const t = l.texte.trim();
    const i0 = pos, i1 = pos + t.length - 1;
    bornes.push([al.character_start_times_seconds[i0], al.character_end_times_seconds[i1]]);
    pos += t.length + 1;
  }
  const total = duree(mp3);
  const sortie = [];
  for (let k = 0; k < lignes.length; k++) {
    const debut = Math.max(0, bornes[k][0] - 0.04);
    const fin = Math.min(total, bornes[k][1] + 0.08);
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(debut), '-to', String(fin), '-i', mp3,
      '-af', 'afade=t=in:d=0.015,areverse,afade=t=in:d=0.04,areverse', '-ac', '1', '-ar', '48000', lignes[k].fichier]);
    if (r.status !== 0) throw new Error(`ffmpeg : ${r.stderr}`);
    const suivant = k + 1 < lignes.length ? Math.max(0, bornes[k + 1][0] - 0.04) : fin;
    sortie.push({ fichier: lignes[k].fichier, duree: duree(lignes[k].fichier), pause: Math.max(0.12, suivant - fin) });
  }
  return sortie;
}
