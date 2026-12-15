/**
 * Choisir une voix ElevenLabs : cherche des voix d'homme françaises dans la bibliothèque,
 * puis fait dire la même phrase à chacune (essais/eleven-<nom>.m4a).
 *
 *   node eleven-voix.mjs                 -> liste les candidates (aucun crédit consommé)
 *   node eleven-voix.mjs essai <id> ...  -> fait dire la phrase test aux voix données (~160 crédits par voix)
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { api, phrase } from './elevenlabs.mjs';

const ici = import.meta.dirname;
const essais = path.join(ici, 'essais');
fs.mkdirSync(essais, { recursive: true });
const PHRASE = "Le piston, c'est le cœur de ton moteur. Il descend, il remonte, des dizaines de fois par seconde. Et à chaque tour, ses segments retiennent la compression.";
const [mode, ...ids] = process.argv.slice(2);

if (mode !== 'essai') {
  const vues = new Map();
  for (const q of ['use_cases=narrative_story', 'use_cases=informative_educational', 'use_cases=social_media', '']) {
    const r = await api(`/v1/shared-voices?page_size=60&language=fr&gender=male&sort=usage_character_count_1y&${q}`);
    for (const v of r.voices) vues.set(v.voice_id, v);
  }
  const liste = [...vues.values()].sort((a, b) => (b.usage_character_count_1y ?? 0) - (a.usage_character_count_1y ?? 0));
  fs.writeFileSync(path.join(essais, 'candidates-elevenlabs.json'), JSON.stringify(liste, null, 2));
  for (const v of liste.slice(0, 40)) {
    console.log([v.voice_id, v.public_owner_id.slice(0, 8), v.name, v.accent, v.age, v.descriptive, v.use_case, v.usage_character_count_1y].join(' | '));
  }
} else {
  const toutes = JSON.parse(fs.readFileSync(path.join(essais, 'candidates-elevenlabs.json'), 'utf8'));
  const miennes = (await api('/v1/voices')).voices;
  for (const id of ids) {
    const v = toutes.find((x) => x.voice_id === id);
    let voix = miennes.find((m) => m.voice_id === id || m.name === `RF ${v?.name}`)?.voice_id ?? id;
    let mp3;
    try {
      mp3 = await phrase({ texte: PHRASE, voix });
    } catch (e) {
      if (!v || ![400, 404].includes(e.status)) throw e;
      // Voix de la bibliothèque pas encore ajoutée au compte : on l'ajoute, puis on réessaie.
      voix = (await api(`/v1/voices/add/${v.public_owner_id}/${v.voice_id}`, { methode: 'POST', corps: { new_name: `RF ${v.name}` } })).voice_id;
      mp3 = await phrase({ texte: PHRASE, voix });
    }
    const nom = (v?.name ?? id).normalize('NFD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
    const sortie = path.join(essais, `eleven-${nom}.m4a`);
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', 'loudnorm=I=-16', '-c:a', 'aac', '-b:a', '160k', sortie]);
    console.log(voix, sortie);
  }
}
