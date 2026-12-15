// Publie un réel sur Instagram (@ride_factory.be) et sur la page Facebook Ride Factory.
// Usage : node scripts/publier-meta.mjs <video.mp4> <legende.txt> [--couverture=9.6] [--seulement=instagram|facebook]
// Jeton : META_ACCESS_TOKEN (utilisateur système), META_PAGE_ID, META_IG_ID dans .env.
// Règle : ne publier que des contenus validés par le gérant (CLAUDE.md, règle 4).
import fs from 'node:fs';

try { process.loadEnvFile('.env'); } catch {}
const { META_ACCESS_TOKEN: T, META_PAGE_ID: PAGE, META_IG_ID: IG } = process.env;
if (!T || !PAGE || !IG) throw new Error('META_ACCESS_TOKEN, META_PAGE_ID et META_IG_ID sont requis dans .env');
const V = 'v23.0';
const G = `https://graph.facebook.com/${V}`;

const [video, fichierLegende, ...opts] = process.argv.slice(2);
if (!video || !fichierLegende) throw new Error('Usage : node scripts/publier-meta.mjs <video.mp4> <legende.txt>');
const opt = Object.fromEntries(opts.map((o) => o.replace(/^--/, '').split('=')));
const legende = fs.readFileSync(fichierLegende, 'utf8').trim();
const octets = fs.readFileSync(video);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(chemin, { methode = 'GET', params = {}, jeton = T } = {}) {
  const corps = new URLSearchParams(params);
  const url = `${G}${chemin}${methode === 'GET' && corps.size ? `?${corps}` : ''}`;
  const r = await fetch(url, { method: methode, headers: { Authorization: `Bearer ${jeton}` }, body: methode === 'GET' ? undefined : corps });
  const j = await r.json();
  if (j.error) throw new Error(`${chemin} : ${j.error.message}`);
  return j;
}

async function envoyer(url, jeton) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `OAuth ${jeton}`, offset: '0', file_size: String(octets.length), 'Content-Type': 'application/octet-stream' },
    body: octets,
  });
  const j = await r.json();
  if (!r.ok || j.error || j.success === false) throw new Error(`envoi de la vidéo : ${JSON.stringify(j)}`);
}

async function instagram() {
  const c = await api(`/${IG}/media`, {
    methode: 'POST',
    params: { media_type: 'REELS', upload_type: 'resumable', caption: legende, share_to_feed: 'true', thumb_offset: String(Math.round(Number(opt.couverture ?? 0) * 1000)) },
  });
  await envoyer(`https://rupload.facebook.com/ig-api-upload/${V}/${c.id}`, T);
  for (let i = 0; i < 60; i++) {
    const s = await api(`/${c.id}`, { params: { fields: 'status_code,status' } });
    if (s.status_code === 'FINISHED') break;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`Instagram : ${s.status}`);
    await pause(5000);
  }
  const p = await api(`/${IG}/media_publish`, { methode: 'POST', params: { creation_id: c.id } });
  const m = await api(`/${p.id}`, { params: { fields: 'permalink' } });
  return m.permalink;
}

async function facebook() {
  const { access_token: jp } = await api(`/${PAGE}`, { params: { fields: 'access_token' } });
  const d = await api(`/${PAGE}/video_reels`, { methode: 'POST', params: { upload_phase: 'start' }, jeton: jp });
  await envoyer(d.upload_url ?? `https://rupload.facebook.com/video-upload/${V}/${d.video_id}`, jp);
  await api(`/${PAGE}/video_reels`, {
    methode: 'POST',
    params: { upload_phase: 'finish', video_id: d.video_id, video_state: 'PUBLISHED', description: legende },
    jeton: jp,
  });
  return `https://www.facebook.com/reel/${d.video_id}`;
}

const cibles = opt.seulement ? [opt.seulement] : ['instagram', 'facebook'];
for (const c of cibles) {
  try {
    console.log(`${c} : ${await (c === 'instagram' ? instagram() : facebook())}`);
  } catch (e) {
    console.log(`${c} : ÉCHEC ${e.message}`);
    process.exitCode = 1;
  }
}
