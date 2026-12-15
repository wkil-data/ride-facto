// Publie sur Instagram (@ride_factory.be) et sur la page Facebook Ride Factory :
//   un réel     : node scripts/publier-meta.mjs <video.mp4> <legende.txt> [--couverture=9.6]
//   une image   : node scripts/publier-meta.mjs <image.jpg> <legende.txt>
//   un carrousel: node scripts/publier-meta.mjs <1.jpg> <2.jpg> ... <legende.txt>   (2 à 10 images JPG)
// Option : --seulement=instagram|facebook
// Jeton : META_ACCESS_TOKEN (utilisateur système), META_PAGE_ID, META_IG_ID dans .env.
// Règle : ne publier que des contenus validés par le gérant (CLAUDE.md, règle 4).
import fs from 'node:fs';

try { process.loadEnvFile('.env'); } catch {}
const { META_ACCESS_TOKEN: T, META_PAGE_ID: PAGE, META_IG_ID: IG } = process.env;
if (!T || !PAGE || !IG) throw new Error('META_ACCESS_TOKEN, META_PAGE_ID et META_IG_ID sont requis dans .env');
const V = 'v23.0';
const G = `https://graph.facebook.com/${V}`;

const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((o) => o.replace(/^--/, '').split('=')));
const pos = args.filter((a) => !a.startsWith('--'));
const fichierLegende = pos.pop();
const medias = pos;
if (!medias.length || !fichierLegende?.endsWith('.txt')) throw new Error('Usage : node scripts/publier-meta.mjs <media...> <legende.txt>');
const legende = fs.readFileSync(fichierLegende, 'utf8').trim();
const estVideo = /\.mp4$/i.test(medias[0]);
if (!estVideo && medias.some((m) => !/\.jpe?g$/i.test(m))) throw new Error('Images : JPG uniquement');
if (medias.length > 10) throw new Error('10 images au plus');
const octets = estVideo ? fs.readFileSync(medias[0]) : null;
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

// Images : envoyées une fois sur la page Facebook (non publiées), puis Instagram les récupère à leur adresse.
let photos = null;
async function photosPage(jp) {
  if (photos) return photos;
  photos = [];
  for (const m of medias) {
    const f = new FormData();
    f.set('published', 'false');
    f.set('source', new Blob([fs.readFileSync(m)], { type: 'image/jpeg' }), m.split('/').pop());
    const r = await (await fetch(`${G}/${PAGE}/photos`, { method: 'POST', headers: { Authorization: `Bearer ${jp}` }, body: f })).json();
    if (r.error) throw new Error(`envoi de ${m} : ${r.error.message}`);
    const { images } = await api(`/${r.id}`, { params: { fields: 'images' }, jeton: jp });
    photos.push({ id: r.id, url: images.sort((a, b) => b.width - a.width)[0].source });
  }
  return photos;
}
const jetonPage = async () => (await api(`/${PAGE}`, { params: { fields: 'access_token' } })).access_token;

async function attendre(id) {
  for (let i = 0; i < 60; i++) {
    const s = await api(`/${id}`, { params: { fields: 'status_code,status' } });
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`Instagram : ${s.status}`);
    await pause(3000);
  }
}

async function instagramImages() {
  const ph = await photosPage(await jetonPage());
  let id;
  if (ph.length === 1) {
    id = (await api(`/${IG}/media`, { methode: 'POST', params: { image_url: ph[0].url, caption: legende } })).id;
  } else {
    const enfants = [];
    for (const p of ph) enfants.push((await api(`/${IG}/media`, { methode: 'POST', params: { image_url: p.url, is_carousel_item: 'true' } })).id);
    for (const e of enfants) await attendre(e);
    id = (await api(`/${IG}/media`, { methode: 'POST', params: { media_type: 'CAROUSEL', children: enfants.join(','), caption: legende } })).id;
  }
  await attendre(id);
  const p = await api(`/${IG}/media_publish`, { methode: 'POST', params: { creation_id: id } });
  return (await api(`/${p.id}`, { params: { fields: 'permalink' } })).permalink;
}

async function facebookImages() {
  const jp = await jetonPage();
  const ph = await photosPage(jp);
  const params = { message: legende };
  ph.forEach((p, i) => (params[`attached_media[${i}]`] = JSON.stringify({ media_fbid: p.id })));
  const r = await api(`/${PAGE}/feed`, { methode: 'POST', params, jeton: jp });
  return `https://www.facebook.com/${r.id}`;
}

const cibles = opt.seulement ? [opt.seulement] : ['instagram', 'facebook'];
for (const c of cibles) {
  try {
    const f = estVideo ? (c === 'instagram' ? instagram : facebook) : c === 'instagram' ? instagramImages : facebookImages;
    console.log(`${c} : ${await f()}`);
  } catch (e) {
    console.log(`${c} : ÉCHEC ${e.message}`);
    process.exitCode = 1;
  }
}
