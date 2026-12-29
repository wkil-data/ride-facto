/**
 * IndexNow : prévient Bing (et Yandex, Seznam…) des pages du site modifiées, sans attendre leur passage.
 * La clé n'est pas un secret : elle doit être publique, dans public/<clé>.txt.
 *
 *   node scripts/indexnow.mjs          -> pages dont le lastmod du sitemap en ligne date de moins de 3 jours
 *   node scripts/indexnow.mjs --tout   -> toutes les pages du sitemap
 */
const SITE = 'https://ride-factory.be';
const CLE = '3c6415b1f2657699235778479f80297f';
const tout = process.argv.includes('--tout');

// Attend que le fichier de clé soit en ligne (Hostinger reconstruit le site après chaque push).
for (let essai = 0; ; essai++) {
  const r = await fetch(`${SITE}/${CLE}.txt`, { cache: 'no-store' });
  if (r.ok && (await r.text()).trim() === CLE) break;
  if (essai === 20) throw new Error(`clé IndexNow absente de ${SITE}/${CLE}.txt`);
  await new Promise((ok) => setTimeout(ok, 30_000));
}

const sitemap = await (await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' })).text();
const limite = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)]
  .filter(([, , lastmod]) => tout || lastmod >= limite)
  .map(([, loc]) => loc);
if (!pages.length) {
  console.log('IndexNow : aucune page modifiée ces 3 derniers jours');
  process.exit(0);
}

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: CLE, keyLocation: `${SITE}/${CLE}.txt`, urlList: pages }),
});
// 200 = reçu, 202 = reçu (clé en cours de vérification). 4xx : clé ou URL refusée.
console.log(`IndexNow : ${pages.length} page(s) envoyée(s), réponse ${r.status}`);
if (r.status >= 400) process.exit(1);
